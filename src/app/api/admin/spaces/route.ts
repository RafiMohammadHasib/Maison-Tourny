import { NextResponse } from "next/server";
import {
  getLiveMergedSpacesContext,
  getCustomSpaceOverrides,
  SpaceInventoryRecord,
  saveCustomSpaceOverride,
  removeCustomSpace
} from "@/lib/inventorySync";
import { SPACES } from "@/data/spaces";
import {
  isOvhBridgeConfigured,
  addOvhSpace,
  deleteOvhSpace,
  fetchOvhSetting,
  saveOvhSetting
} from "@/lib/ovhBridge";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// In-memory / file cache for space state overrides
let customSpacesCache: SpaceInventoryRecord[] | null = null;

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
    customSpacesCache = ctx.spaces;

    return NextResponse.json(
      {
        success: true,
        source: ctx.source,
        spaces: ctx.spaces,
        metrics: ctx.metrics,
        timestamp: new Date().toISOString()
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
        }
      }
    );
  } catch (err) {
    console.error("Error fetching spaces inventory:", err);
    return NextResponse.json(
      { success: false, message: "Erreur lors du chargement des espaces" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: "ID manquant." }, { status: 400 });
    }

    // Persist to disk
    const savedOverride = saveCustomSpaceOverride(id, body);

    // Refresh merged inventory with live leads/overrides
    const ctx = await getLiveMergedSpacesContext();
    customSpacesCache = ctx.spaces;
    const updatedSpace = customSpacesCache.find((s) => s.id === id) || null;

    // Sync to OVH MySQL Database (mc_spaces upsert + rich multilingual map in mc_settings)
    let ovhSuccess = false;
    if (isOvhBridgeConfigured()) {
      try {
        const [spaceSync, mapSync] = await Promise.all([
          updatedSpace ? addOvhSpace(updatedSpace) : Promise.resolve({ success: false }),
          syncSpaceMapToOvh(id, "upsert", savedOverride)
        ]);
        ovhSuccess = Boolean(spaceSync.success || mapSync);
      } catch (e) {
        console.warn("Could not sync space to OVH:", e);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Espace mis à jour avec succès.",
      space: updatedSpace,
      syncedWithOvh: ovhSuccess
    });
  } catch (err) {
    console.error("Error updating space:", err);
    return NextResponse.json({ success: false, message: "Erreur mise à jour espace" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.id || !body.name) {
      return NextResponse.json({ success: false, message: "ID et nom requis" }, { status: 400 });
    }

    // Persist to disk
    const savedOverride = saveCustomSpaceOverride(body.id, body);

    // Refresh cache with live leads & OVH context
    const ctx = await getLiveMergedSpacesContext();
    customSpacesCache = ctx.spaces;
    const createdSpace = customSpacesCache.find((s) => s.id === body.id) || body;

    let ovhSuccess = false;
    if (isOvhBridgeConfigured()) {
      try {
        const [spaceSync, mapSync] = await Promise.all([
          addOvhSpace(createdSpace),
          syncSpaceMapToOvh(body.id, "upsert", savedOverride)
        ]);
        ovhSuccess = Boolean(spaceSync.success && mapSync);
      } catch (e) {
        console.warn("Could not add space to OVH:", e);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Espace créé",
      space: createdSpace,
      syncedWithOvh: ovhSuccess
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Erreur création espace" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, message: "ID requis" }, { status: 400 });
    }

    // Remove or mark deleted on disk
    removeCustomSpace(id);

    // Refresh cache
    const ctx = await getLiveMergedSpacesContext();
    customSpacesCache = ctx.spaces;

    let ovhSuccess = false;
    if (isOvhBridgeConfigured()) {
      try {
        const [delRes, mapSync] = await Promise.all([
          deleteOvhSpace(id),
          syncSpaceMapToOvh(id, "delete")
        ]);
        ovhSuccess = Boolean(delRes.success || mapSync);
      } catch (e) {
        console.warn("Could not delete space in OVH:", e);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Espace supprimé",
      syncedWithOvh: ovhSuccess
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Erreur suppression espace" }, { status: 500 });
  }
}
