/**
 * Central Tydeck Reservation Redirect Configuration for Maison Tourny.
 *
 * Applies ONLY to meeting rooms (Rooms 1–4) and open-plan office day passes.
 * Private offices and year-round / monthly open-plan desks are submitted
 * directly via the website enquiry form (received in the Opportunity Board).
 */
export const TYDECK_URLS = {
  openSpace:
    process.env.NEXT_PUBLIC_TYDECK_OPEN_SPACE_URL ||
    "https://app.tydeck.io/marketplace/t-6b19de45824d558f02f70a8c03d4c931.coworking",
  meetingRoom1:
    process.env.NEXT_PUBLIC_TYDECK_MEETING_ROOM_1_URL ||
    "https://app.tydeck.io/marketplace/m-a2c18a9ffe18b2bb2f0f27f74c8f4616",
  meetingRoom2:
    process.env.NEXT_PUBLIC_TYDECK_MEETING_ROOM_2_URL ||
    "https://app.tydeck.io/marketplace/m-891a0a75d3224d913167e8ae0c9a4ecc",
  meetingRoom3:
    process.env.NEXT_PUBLIC_TYDECK_MEETING_ROOM_3_URL ||
    "https://app.tydeck.io/marketplace/m-6c4e838b27f2447b0cc5b9089d48a4ae",
  meetingRoom4:
    process.env.NEXT_PUBLIC_TYDECK_MEETING_ROOM_4_URL ||
    "https://app.tydeck.io/marketplace/m-6813cf77ba35f37b71e2bf7e97d5b3a5",
  meetingRooms:
    process.env.NEXT_PUBLIC_TYDECK_MEETING_ROOMS_URL ||
    "https://app.tydeck.io/marketplace/m-6c4e838b27f2447b0cc5b9089d48a4ae",
};

export const TYDECK_SPACE_MAP: Record<string, string> = {
  "open-space-flexible": TYDECK_URLS.openSpace,
  "meeting-room-small-1": TYDECK_URLS.meetingRoom1,
  "meeting-room-small-2": TYDECK_URLS.meetingRoom2,
  "meeting-room-large": TYDECK_URLS.meetingRoom3,
  "meeting-room-4": TYDECK_URLS.meetingRoom4,
};

export function hasTydeckUrl(
  category: "open-space" | "meeting-room",
  spaceId?: string
): boolean {
  return Boolean(getTydeckUrl(category, spaceId));
}

export function getTydeckUrl(
  category: "open-space" | "meeting-room",
  spaceId?: string
): string | null {
  if (spaceId) {
    const mapped = TYDECK_SPACE_MAP[spaceId];
    return mapped && mapped.trim().startsWith("http") ? mapped.trim() : null;
  }
  const url =
    category === "open-space" ? TYDECK_URLS.openSpace : TYDECK_URLS.meetingRooms;
  return url && url.trim().startsWith("http") ? url.trim() : null;
}
