import { NextResponse } from "next/server";
import { getLiveMergedSpacesContext } from "@/lib/inventorySync";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0"
};

export async function GET() {
  try {
    const ctx = await getLiveMergedSpacesContext();

    return NextResponse.json(
      {
        success: true,
        source: ctx.source,
        spaces: ctx.publicSpaces,
        metrics: ctx.metrics,
        timestamp: new Date().toISOString()
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error serving public spaces:", err);
    return NextResponse.json(
      { success: false, message: "Error loading spaces" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
