import { NextResponse } from "next/server";
import {
  getUnifiedSpaces,
  getInventoryMetrics,
  saveCustomSpaceOverride,
  removeCustomSpace
} from "@/lib/inventorySync";
import { getLeads } from "@/lib/leads";
import { getSpacesFromDatabase } from "@/lib/spacesDb";
import {
  isOvhBridgeConfigured,
  updateOvhSpace,
  addOvhSpace,
  deleteOvhSpace
} from "@/lib/ovhBridge";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0"
};

export async function GET() {
  try {
    const result = await getSpacesFromDatabase();
    return NextResponse.json(
      {
        success: true,
        source: result.source,
        spaces: result.spaces,
        metrics: result.metrics,
        timestamp: new Date().toISOString()
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error fetching spaces inventory:", err);
    return NextResponse.json(
      { success: false, message: "Erreur lors du chargement des espaces" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID manquant." },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    if (isOvhBridgeConfigured()) {
      const ovhRes = await updateOvhSpace(id, body);
      if (ovhRes.success && ovhRes.space) {
        saveCustomSpaceOverride(id, ovhRes.space);
        return NextResponse.json(
          {
            success: true,
            message: "Espace mis à jour avec succès dans MySQL.",
            space: ovhRes.space,
            metrics: ovhRes.metrics,
            syncedWithOvh: true
          },
          { headers: NO_CACHE_HEADERS }
        );
      }

      if (ovhRes.notFound) {
        const leads = getLeads();
        const existing = getUnifiedSpaces(leads).find((s) => s.id === id);
        if (existing) {
          const merged = { ...existing, ...body, id };
          const pushRes = await addOvhSpace(merged);
          if (pushRes.success && pushRes.space) {
            saveCustomSpaceOverride(id, pushRes.space);
            return NextResponse.json(
              {
                success: true,
                message: "Espace synchronisé et mis à jour avec succès.",
                space: pushRes.space,
                metrics: pushRes.metrics,
                syncedWithOvh: true
              },
              { headers: NO_CACHE_HEADERS }
            );
          }
        }
        return NextResponse.json(
          { success: false, message: "Espace introuvable." },
          { status: 404, headers: NO_CACHE_HEADERS }
        );
      }

      if (!ovhRes.unreachable) {
        return NextResponse.json(
          { success: false, message: ovhRes.error || "Erreur base de données OVH" },
          { status: 502, headers: NO_CACHE_HEADERS }
        );
      }
    }

    // Local fallback when OVH is not configured or unreachable
    saveCustomSpaceOverride(id, body);
    const leads = getLeads();
    const updatedSpace = getUnifiedSpaces(leads).find((s) => s.id === id) || null;

    return NextResponse.json(
      {
        success: true,
        message: "Espace mis à jour avec succès.",
        space: updatedSpace,
        metrics: getInventoryMetrics(leads),
        syncedWithOvh: false
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error updating space:", err);
    return NextResponse.json(
      { success: false, message: "Erreur mise à jour espace" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.id || !body.name) {
      return NextResponse.json(
        { success: false, message: "ID et nom requis" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    if (isOvhBridgeConfigured()) {
      const ovhRes = await addOvhSpace(body);
      if (ovhRes.success && ovhRes.space) {
        saveCustomSpaceOverride(body.id, ovhRes.space);
        return NextResponse.json(
          {
            success: true,
            message: "Espace créé et enregistré dans MySQL.",
            space: ovhRes.space,
            metrics: ovhRes.metrics,
            syncedWithOvh: true
          },
          { headers: NO_CACHE_HEADERS }
        );
      }

      if (!ovhRes.unreachable) {
        return NextResponse.json(
          { success: false, message: ovhRes.error || "Erreur création espace dans MySQL" },
          { status: 502, headers: NO_CACHE_HEADERS }
        );
      }
    }

    saveCustomSpaceOverride(body.id, body);
    const leads = getLeads();
    const createdSpace = getUnifiedSpaces(leads).find((s) => s.id === body.id) || body;

    return NextResponse.json(
      {
        success: true,
        message: "Espace créé",
        space: createdSpace,
        metrics: getInventoryMetrics(leads),
        syncedWithOvh: false
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error creating space:", err);
    return NextResponse.json(
      { success: false, message: "Erreur création espace" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID requis" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    let ovhSuccess = false;
    let ovhMetrics: any = null;
    if (isOvhBridgeConfigured()) {
      const ovhRes = await deleteOvhSpace(id);
      if (ovhRes.success) {
        ovhSuccess = true;
        ovhMetrics = ovhRes.metrics;
      } else if (!ovhRes.unreachable) {
        return NextResponse.json(
          { success: false, message: ovhRes.error || "Erreur suppression espace dans MySQL" },
          { status: 502, headers: NO_CACHE_HEADERS }
        );
      }
    }

    removeCustomSpace(id);

    return NextResponse.json(
      {
        success: true,
        message: "Espace supprimé",
        metrics: ovhMetrics,
        syncedWithOvh: ovhSuccess
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error deleting space:", err);
    return NextResponse.json(
      { success: false, message: "Erreur suppression espace" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
