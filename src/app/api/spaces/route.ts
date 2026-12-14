import { NextResponse } from "next/server";
import { getPublicSpacesFromDatabase } from "@/lib/spacesDb";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0"
};

export async function GET() {
  try {
    const result = await getPublicSpacesFromDatabase();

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
    console.error("Error serving public spaces:", err);
    return NextResponse.json(
      { success: false, message: "Error loading spaces" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
