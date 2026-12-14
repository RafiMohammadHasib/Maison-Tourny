import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  createSession,
  verifySession,
  revokeSession,
  SESSION_COOKIE_NAME,
  setSessionUser,
  getSessionUser
} from "@/lib/session";
import {
  getAdminConfig,
  saveAdminConfig,
  findAdminUser,
  hashAdminPassword,
  verifyAdminPasswordHash,
  AdminUser
} from "@/lib/adminConfig";
import {
  isOvhBridgeConfigured,
  fetchOvhSetting,
  saveOvhSetting,
  verifyOvhAdmin,
  updateOvhAdminPassword
} from "@/lib/ovhBridge";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@maisontourny.fr";

interface DbAdminRecord {
  id: string;
  email: string;
  name: string;
  role: string;
  passwordHash: string;
}

async function getOrSeedOvhSettingsAdmins(): Promise<DbAdminRecord[] | null> {
  const res = await fetchOvhSetting("admin_users");
  if (res.success && Array.isArray(res.value) && res.value.length > 0) {
    return res.value as DbAdminRecord[];
  }

  if (res.notFound || !res.value || (Array.isArray(res.value) && res.value.length === 0)) {
    const defaultSeedPass = hashAdminPassword("admin123");
    const seededAdmins: DbAdminRecord[] = [
      {
        id: "ADM-001",
        email: "admin@maisontourny.fr",
        name: "Maison Tourny Admin",
        role: "Super Admin",
        passwordHash: defaultSeedPass
      },
      {
        id: "ADM-002",
        email: "euroitofficial@gmail.com",
        name: "EURO IT (Super Admin)",
        role: "Super Admin",
        passwordHash: hashAdminPassword("admin123")
      }
    ];
    const saveRes = await saveOvhSetting("admin_users", seededAdmins);
    if (saveRes.success) {
      return seededAdmins;
    }
  }

  return null;
}

export async function POST(request: Request) {
  try {
    const { email, password, rememberMe } = await request.json();
    const normalizedEmail = (email || "").trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Veuillez saisir votre adresse email et votre mot de passe."
        },
        { status: 400 }
      );
    }

    let user: AdminUser | null = null;

    // 1. Authenticate strictly against OVH MySQL database when configured
    if (isOvhBridgeConfigured()) {
      const ovhAuth = await verifyOvhAdmin(normalizedEmail, password);

      if (ovhAuth.success && ovhAuth.user) {
        user = {
          email: ovhAuth.user.email,
          name: ovhAuth.user.name,
          role: ovhAuth.user.role || "Super Admin"
        };
      } else if (ovhAuth.notSupported) {
        // Fallback to OVH mc_settings['admin_users'] when updated index.php isn't deployed yet
        const dbAdmins = await getOrSeedOvhSettingsAdmins();
        if (dbAdmins) {
          const matched = dbAdmins.find((u) => u.email.trim().toLowerCase() === normalizedEmail);
          if (matched && verifyAdminPasswordHash(password, matched.passwordHash)) {
            user = {
              email: matched.email,
              name: matched.name,
              role: matched.role || "Super Admin"
            };
          }
        } else {
          return NextResponse.json(
            {
              success: false,
              message: "Impossible de vérifier les identifiants auprès de la base de données."
            },
            { status: 502 }
          );
        }
      } else if (ovhAuth.unreachable) {
        // Offline fallback only when OVH cannot be reached at all
        user = findAdminUser(normalizedEmail, password);
      } else {
        // Authoritative rejection from OVH MySQL
        user = null;
      }
    } else {
      // Local-only fallback when OVH bridge is not configured
      user = findAdminUser(normalizedEmail, password);
    }

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Identifiants invalides. Veuillez vérifier votre adresse email et votre mot de passe."
        },
        { status: 401 }
      );
    }

    // Generate unique cryptographic session
    const isSavedBrowser = Boolean(rememberMe);
    const { token, sessionId, expiresAt, maxAgeSeconds } = await createSession(isSavedBrowser);

    // Save authenticated user profile to active session
    setSessionUser(sessionId, {
      name: user.name,
      email: user.email,
      role: user.role
    });

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      ...(isSavedBrowser ? { maxAge: maxAgeSeconds } : {}),
      path: "/"
    });

    return NextResponse.json({
      success: true,
      message: "Authentification réussie.",
      sessionId,
      expiresAt,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        workspace: "Maison Tourny - Bordeaux Tourny"
      }
    });
  } catch (error: any) {
    console.error("Authentication error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Une erreur interne est survenue lors de l'authentification."
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
    const authResult = await verifySession(sessionCookie?.value);

    if (authResult.valid) {
      const sessionUser = getSessionUser(authResult.sessionId);
      const config = getAdminConfig();

      const user = sessionUser || {
        name: config.name || "Maison Tourny Admin",
        email: config.email || ADMIN_EMAIL,
        role: "Super Admin"
      };

      return NextResponse.json({
        authenticated: true,
        sessionId: authResult.sessionId,
        user: {
          name: user.name,
          email: user.email,
          role: user.role || "Super Admin",
          workspace: "Maison Tourny - Bordeaux Tourny"
        }
      });
    }

    return NextResponse.json({ authenticated: false });
  } catch (error) {
    console.error("Session verification error:", error);
    return NextResponse.json({ authenticated: false });
  }
}

export async function DELETE() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);

    if (sessionCookie?.value) {
      await revokeSession(sessionCookie.value);
    }

    cookieStore.delete(SESSION_COOKIE_NAME);

    return NextResponse.json({
      success: true,
      message: "Déconnexion réussie."
    });
  } catch (error: any) {
    console.error("Sign-out error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Erreur lors de la déconnexion."
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME);
    const authResult = await verifySession(sessionCookie?.value);

    if (!authResult.valid) {
      return NextResponse.json(
        { success: false, message: "Session expirée ou non autorisée. Veuillez vous reconnecter." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const currentPassword = body.currentPassword;
    const newPassword = body.newPassword;
    const confirmPassword = body.confirmPassword || body.confirmNewPassword;

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { success: false, message: "Tous les champs de mot de passe sont requis." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: "Le nouveau mot de passe doit comporter au moins 6 caractères." },
        { status: 400 }
      );
    }

    if (confirmPassword && newPassword !== confirmPassword) {
      return NextResponse.json(
        { success: false, message: "Le nouveau mot de passe et sa confirmation ne correspondent pas." },
        { status: 400 }
      );
    }

    const sessionUser = getSessionUser(authResult.sessionId);
    const targetEmail = (body.email || sessionUser?.email || ADMIN_EMAIL).trim().toLowerCase();

    if (isOvhBridgeConfigured()) {
      const ovhUpdate = await updateOvhAdminPassword(targetEmail, currentPassword, newPassword);

      if (ovhUpdate.success) {
        // Also keep settings_admins backup synced if present
        const dbAdmins = await getOrSeedOvhSettingsAdmins();
        if (dbAdmins) {
          const updatedAdmins = dbAdmins.map((u) =>
            u.email.trim().toLowerCase() === targetEmail
              ? { ...u, passwordHash: hashAdminPassword(newPassword) }
              : u
          );
          await saveOvhSetting("admin_users", updatedAdmins);
        }

        return NextResponse.json({
          success: true,
          message: "Mot de passe administrateur modifié avec succès dans MySQL !",
          syncedWithOvh: true
        });
      }

      if (ovhUpdate.notSupported) {
        const dbAdmins = await getOrSeedOvhSettingsAdmins();
        if (dbAdmins) {
          const idx = dbAdmins.findIndex((u) => u.email.trim().toLowerCase() === targetEmail);
          if (idx === -1 || !verifyAdminPasswordHash(currentPassword, dbAdmins[idx].passwordHash)) {
            return NextResponse.json(
              { success: false, message: "Le mot de passe actuel est incorrect." },
              { status: 400 }
            );
          }
          dbAdmins[idx] = {
            ...dbAdmins[idx],
            passwordHash: hashAdminPassword(newPassword)
          };
          const saveRes = await saveOvhSetting("admin_users", dbAdmins);
          return NextResponse.json({
            success: Boolean(saveRes.success),
            message: saveRes.success
              ? "Mot de passe administrateur modifié avec succès !"
              : saveRes.error || "Erreur sauvegarde mot de passe.",
            syncedWithOvh: Boolean(saveRes.success)
          });
        }
      }

      if (!ovhUpdate.unreachable) {
        return NextResponse.json(
          { success: false, message: ovhUpdate.error || "Le mot de passe actuel est incorrect." },
          { status: 400 }
        );
      }
    }

    // Local fallback when OVH is unconfigured/unreachable
    const localMatch = findAdminUser(targetEmail, currentPassword);
    if (!localMatch) {
      return NextResponse.json(
        { success: false, message: "Le mot de passe actuel est incorrect." },
        { status: 400 }
      );
    }

    saveAdminConfig({ customPassword: hashAdminPassword(newPassword) });

    return NextResponse.json({
      success: true,
      message: "Mot de passe administrateur modifié avec succès !",
      syncedWithOvh: false
    });
  } catch (err: any) {
    console.error("Password update error:", err);
    return NextResponse.json(
      { success: false, message: err.message || "Erreur serveur lors de la mise à jour." },
      { status: 500 }
    );
  }
}
