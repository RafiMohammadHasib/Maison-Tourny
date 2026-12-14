import React from "react";
import MaisonApp from "@/components/MaisonApp";
import { getLiveMergedSpacesContext } from "@/lib/inventorySync";
import { getSiteSettingsAsync } from "@/lib/settingsStore";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [ctx, settingsResult] = await Promise.all([
    getLiveMergedSpacesContext(),
    getSiteSettingsAsync()
  ]);

  const initialSpaces = ctx.publicSpaces;
  const initialCmsContent = settingsResult.settings?.cms_content || null;

  return (
    <MaisonApp
      initialSpaces={initialSpaces}
      initialCmsContent={initialCmsContent}
    />
  );
}
