import { NextResponse } from "next/server";
import {
  getInventoryMetrics,
  getPublicWebsiteSpaces,
  toWebsiteSpaceItem
} from "@/lib/inventorySync";
import { getLeads } from "@/lib/leads";
import { fetchOvhSpaces, isOvhBridgeConfigured } from "@/lib/ovhBridge";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (isOvhBridgeConfigured()) {
      try {
        const ovhRes = await fetchOvhSpaces();
        if (ovhRes.success && Array.isArray(ovhRes.spaces) && ovhRes.spaces.length > 0) {
          return NextResponse.json({
            success: true,
            source: "ovh_mysql",
            spaces: ovhRes.spaces.map(toWebsiteSpaceItem),
            metrics: ovhRes.metrics || getInventoryMetrics(getLeads()),
            timestamp: new Date().toISOString()
          });
        }
      } catch (ovhErr) {
        console.warn("OVH public spaces unreachable, using local inventory:", ovhErr);
      }
    }

    const leads = getLeads();
    const spaces = getPublicWebsiteSpaces(leads);
    const metrics = getInventoryMetrics(leads);

    return NextResponse.json({
      success: true,
      source: "dynamic_inventory",
      spaces,
      metrics,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error("Error serving public spaces:", err);
    return NextResponse.json(
      { success: false, message: "Error loading spaces" },
      { status: 500 }
    );
  }
}
