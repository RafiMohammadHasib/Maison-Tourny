import { getLeads } from "@/lib/leads";
import {
  SpaceInventoryRecord,
  computeInventoryMetrics,
  getUnifiedSpaces,
  toWebsiteSpaceItem
} from "@/lib/inventorySync";
import {
  isOvhBridgeConfigured,
  fetchOvhSpaces,
  fetchOvhSetting,
  bulkSyncSpacesToOvh
} from "@/lib/ovhBridge";
import { SpaceItem } from "@/data/spaces";

/**
 * Fetch spaces directly from OVH MySQL `mc_spaces`.
 * If `mc_spaces` has not been seeded yet, automatically seeds it once with the
 * existing Maison Tourny spaces inventory so database becomes the single source of truth.
 */
export async function getSpacesFromDatabase(): Promise<{
  source: "ovh_mysql" | "local_cache";
  spaces: SpaceInventoryRecord[];
  metrics: ReturnType<typeof computeInventoryMetrics>;
}> {
  const leads = getLeads();

  if (isOvhBridgeConfigured()) {
    try {
      const ovhRes = await fetchOvhSpaces();
      if (ovhRes.success && Array.isArray(ovhRes.spaces)) {
        if (ovhRes.spaces.length > 0) {
          return {
            source: "ovh_mysql",
            spaces: ovhRes.spaces,
            metrics: ovhRes.metrics || computeInventoryMetrics(ovhRes.spaces, leads)
          };
        }

        // Empty `mc_spaces` table -> check if already seeded before
        const seededFlag = await fetchOvhSetting("spaces_seeded");
        const alreadySeeded = seededFlag.value === true || seededFlag.value === "true";

        if (!alreadySeeded) {
          const initialSpaces = getUnifiedSpaces(leads).map((sp, index) => ({
            ...sp,
            sortOrder: index
          }));
          const syncRes = await bulkSyncSpacesToOvh(initialSpaces);
          const resolvedSpaces =
            syncRes.success && Array.isArray(syncRes.spaces) && syncRes.spaces.length > 0
              ? syncRes.spaces
              : initialSpaces;

          return {
            source: "ovh_mysql",
            spaces: resolvedSpaces,
            metrics: computeInventoryMetrics(resolvedSpaces, leads)
          };
        }

        return {
          source: "ovh_mysql",
          spaces: [],
          metrics: computeInventoryMetrics([], leads)
        };
      }
    } catch (err) {
      console.warn("OVH spaces unreachable, falling back to local inventory:", err);
    }
  }

  const localSpaces = getUnifiedSpaces(leads);
  return {
    source: "local_cache",
    spaces: localSpaces,
    metrics: computeInventoryMetrics(localSpaces, leads)
  };
}

export async function getPublicSpacesFromDatabase(): Promise<{
  source: "ovh_mysql" | "local_cache";
  spaces: SpaceItem[];
  metrics: ReturnType<typeof computeInventoryMetrics>;
}> {
  const result = await getSpacesFromDatabase();
  const publicSpaces = result.spaces
    .filter((s) => !s.hiddenOnWebsite)
    .map(toWebsiteSpaceItem);

  return {
    source: result.source,
    spaces: publicSpaces,
    metrics: result.metrics
  };
}
