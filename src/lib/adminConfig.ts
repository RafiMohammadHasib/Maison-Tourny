import fs from "fs";
import path from "path";
import crypto from "crypto";

export interface AdminUser {
  email: string;
  name: string;
  role: string;
  passwordHash?: string;
}

export interface AdminConfig {
  email: string;
  name: string;
  customPassword?: string;
  updatedAt?: string;
  superAdmins?: AdminUser[];
}

const CONFIG_PATH = path.join(process.cwd(), "src", "data", "admin_config.json");

export function hashAdminPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyAdminPasswordHash(password: string, stored: string | undefined): boolean {
  if (!password || !stored) return false;
  if (stored.startsWith("scrypt:")) {
    const parts = stored.split(":");
    if (parts.length !== 3) return false;
    const [, salt, hexHash] = parts;
    const expected = Buffer.from(hexHash, "hex");
    const actual = crypto.scryptSync(password, salt, 64);
    if (expected.length !== actual.length) return false;
    return crypto.timingSafeEqual(expected, actual);
  }
  const a = Buffer.from(password, "utf-8");
  const b = Buffer.from(stored, "utf-8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function getAdminConfig(): AdminConfig {
  try {
    if (fs.existsSync(CONFIG_PATH)) {
      const data = fs.readFileSync(CONFIG_PATH, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Failed to read admin_config.json:", err);
  }
  return {
    email: process.env.ADMIN_EMAIL || "admin@maisontourny.fr",
    name: "Maison Tourny Admin",
    customPassword: "",
    superAdmins: []
  };
}

export function saveAdminConfig(config: Partial<AdminConfig>): AdminConfig {
  const current = getAdminConfig();
  const merged: AdminConfig = {
    ...current,
    ...config,
    updatedAt: new Date().toISOString()
  };
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(merged, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save admin_config.json:", err);
  }
  return merged;
}

export function findAdminUser(email: string, password?: string): AdminUser | null {
  const normalizedEmail = (email || "").trim().toLowerCase();
  if (!normalizedEmail) return null;

  const config = getAdminConfig();

  // Check superAdmins list from config (if populated)
  const superAdmins = Array.isArray(config.superAdmins) ? config.superAdmins : [];
  const matchedSuper = superAdmins.find(
    (u) => u.email.trim().toLowerCase() === normalizedEmail
  );
  if (matchedSuper) {
    if (password === undefined) {
      return {
        email: matchedSuper.email,
        name: matchedSuper.name,
        role: matchedSuper.role || "Super Admin"
      };
    }
    if (verifyAdminPasswordHash(password, matchedSuper.passwordHash)) {
      return {
        email: matchedSuper.email,
        name: matchedSuper.name,
        role: matchedSuper.role || "Super Admin"
      };
    }
    return null;
  }

  // Check primary admin in config
  const effectiveEmail = (config.email || process.env.ADMIN_EMAIL || "admin@maisontourny.fr").trim().toLowerCase();
  if (normalizedEmail === effectiveEmail) {
    if (password === undefined) {
      return {
        email: config.email || "admin@maisontourny.fr",
        name: config.name || "Maison Tourny Admin",
        role: "Super Admin"
      };
    }
    if (verifyAdminPasswordHash(password, config.customPassword)) {
      return {
        email: config.email || "admin@maisontourny.fr",
        name: config.name || "Maison Tourny Admin",
        role: "Super Admin"
      };
    }
  }

  return null;
}

export function verifyAdminPassword(password: string): boolean {
  const config = getAdminConfig();
  return verifyAdminPasswordHash(password, config.customPassword);
}
