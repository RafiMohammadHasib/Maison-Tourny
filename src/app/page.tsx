import React from "react";
import MaisonApp from "@/components/MaisonApp";
import { getPublicSpacesFromDatabase } from "@/lib/spacesDb";
import { getSiteSettingsAsync } from "@/lib/settingsStore";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [spacesResult, settingsResult] = await Promise.all([
    getPublicSpacesFromDatabase(),
    getSiteSettingsAsync()
  ]);

  const initialSpaces = spacesResult.spaces;
  const initialCmsContent = settingsResult.settings?.cms_content || null;

  return (
    <MaisonApp
      initialSpaces={initialSpaces}
      initialCmsContent={initialCmsContent}
    />
  );
}
