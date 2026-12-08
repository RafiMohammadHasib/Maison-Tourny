import React from "react";
import MaisonApp from "@/components/MaisonApp";
import { getPublicWebsiteSpaces } from "@/lib/inventorySync";
import { getLocalSettings } from "@/lib/settingsStore";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const initialSpaces = getPublicWebsiteSpaces();
  const initialCmsContent = getLocalSettings().cms_content || null;
  return (
    <MaisonApp
      initialSpaces={initialSpaces}
      initialCmsContent={initialCmsContent}
    />
  );
}
