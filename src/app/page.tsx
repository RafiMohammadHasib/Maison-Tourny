import React from "react";
import MaisonApp from "@/components/MaisonApp";
import { getLiveMergedSpacesContext } from "@/lib/inventorySync";
import { fetchOvhSetting, isOvhBridgeConfigured } from "@/lib/ovhBridge";
import { getLocalSettings } from "@/lib/settingsStore";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const ctx = await getLiveMergedSpacesContext();

  let initialCmsContent = getLocalSettings().cms_content || null;
  if (isOvhBridgeConfigured()) {
    try {
      const cmsRes = await fetchOvhSetting("cms_content");
      if (cmsRes.success && cmsRes.value && typeof cmsRes.value === "object") {
        initialCmsContent = cmsRes.value;
      }
    } catch {
      // Keep local settings fallback
    }
  }

  return (
    <MaisonApp
      initialSpaces={ctx.publicSpaces}
      initialCmsContent={initialCmsContent}
    />
  );
}
