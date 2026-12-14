import { NextResponse } from "next/server";
import {
  getUnifiedSpaces,
  getInventoryMetrics,
  getLiveMergedSpacesContext,
  getCustomSpaceOverrides,
  SpaceInventoryRecord,
  saveCustomSpaceOverride,
  removeCustomSpace
} from "@/lib/inventorySync";
import { getLeads } from "@/lib/leads";
import { SPACES } from "@/data/spaces";
import {
  isOvhBridgeConfigured,
  updateOvhSpace,
  addOvhSpace,
  deleteOvhSpace,
  fetchOvhSetting,
  saveOvhSetting
} from "@/lib/ovhBridge";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0"
};

async function syncSpaceMapToOvh(id: string, mode: "upsert" | "delete", patch?: Partial<SpaceInventoryRecord>) {
  if (!isOvhBridgeConfigured()) return false;
  try {
    const existingRes = await fetchOvhSetting("spaces_custom_map");
    const remoteMap =
      existingRes.success && existingRes.value && typeof existingRes.value === "object"
        ? { ...existingRes.value }
        : {};
    const mergedMap: Record<string, any> = { ...remoteMap, ...getCustomSpaceOverrides() };

    if (mode === "delete") {
      if (SPACES.some((s) => s.id === id)) {
        mergedMap[id] = { ...(mergedMap[id] || {}), id, deleted: true };
      } else {
        delete mergedMap[id];
      }
    } else if (patch) {
      mergedMap[id] = { ...(mergedMap[id] || {}), ...patch, id, deleted: false };
    }

    const saveRes = await saveOvhSetting("spaces_custom_map", mergedMap);
    return Boolean(saveRes.success);
  } catch (err) {
    console.warn("Could not sync spaces_custom_map to OVH:", err);
    return false;
  }
}

export async function GET() {
  try {
    const ctx = await getLiveMergedSpacesContext();

    return NextResponse.json(
      {
        success: true,
        source: ctx.source,
        spaces: ctx.spaces,
        metrics: ctx.metrics,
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

    const savedOverride = saveCustomSpaceOverride(id, body);
    const ctx = await getLiveMergedSpacesContext();
    const updatedSpace = ctx.spaces.find((s) => s.id === id) || null;

    if (isOvhBridgeConfigured()) {
      const ovhRes = updatedSpace
        ? await addOvhSpace(updatedSpace)
        : await updateOvhSpace(id, body);

      if (ovhRes.success) {
        await syncSpaceMapToOvh(id, "upsert", savedOverride);
        const refreshed = await getLiveMergedSpacesContext();
        const finalSpace = refreshed.spaces.find((s) => s.id === id) || updatedSpace || ovhRes.space;
        return NextResponse.json(
          {
            success: true,
            message: "Espace mis à jour avec succès dans MySQL.",
            space: finalSpace,
            metrics: refreshed.metrics,
            syncedWithOvh: true
          },
          { headers: NO_CACHE_HEADERS }
        );
      }

      if (!("unreachable" in ovhRes && ovhRes.unreachable)) {
        return NextResponse.json(
          { success: false, message: ovhRes.error || "Erreur base de données OVH" },
          { status: 502, headers: NO_CACHE_HEADERS }
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Espace mis à jour avec succès.",
        space: updatedSpace,
        metrics: ctx.metrics,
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

    const savedOverride = saveCustomSpaceOverride(body.id, body);
    const ctx = await getLiveMergedSpacesContext();
    const createdSpace = ctx.spaces.find((s) => s.id === body.id) || body;

    if (isOvhBridgeConfigured()) {
      const ovhRes = await addOvhSpace(createdSpace);
      if (ovhRes.success && ovhRes.space) {
        saveCustomSpaceOverride(body.id, { ...savedOverride, ...ovhRes.space });
        await syncSpaceMapToOvh(body.id, "upsert", savedOverride);
        const refreshed = await getLiveMergedSpacesContext();
        const finalSpace = refreshed.spaces.find((s) => s.id === body.id) || createdSpace;
        return NextResponse.json(
          {
            success: true,
            message: "Espace créé et enregistré dans MySQL.",
            space: finalSpace,
            metrics: refreshed.metrics,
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

    const leads = getLeads();
    return NextResponse.json(
      {
        success: true,
        message: "Espace créé",
        space: getUnifiedSpaces(leads).find((s) => s.id === body.id) || createdSpace,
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
    if (isOvhBridgeConfigured()) {
      const ovhRes = await deleteOvhSpace(id);
      if (ovhRes.success) {
        removeCustomSpace(id);
        await syncSpaceMapToOvh(id, "delete");
        ovhSuccess = true;
      } else if (!ovhRes.unreachable) {
        return NextResponse.json(
          { success: false, message: ovhRes.error || "Erreur suppression espace dans MySQL" },
          { status: 502, headers: NO_CACHE_HEADERS }
        );
      }
    } else {
      removeCustomSpace(id);
    }

    const refreshed = await getLiveMergedSpacesContext();

    return NextResponse.json(
      {
        success: true,
        message: "Espace supprimé",
        metrics: refreshed.metrics,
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
