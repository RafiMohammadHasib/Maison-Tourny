import fs from "fs";
import path from "path";
import {
  isOvhBridgeConfigured,
  fetchOvhSettings,
  saveOvhSettingsBulk,
  saveOvhSetting
} from "./ovhBridge";

export interface SeoSettings {
  googleTagId: string; // e.g. "GTM-K7CVNBTS" or "G-XXXXXXXXXX"
  googleTagEnabled: boolean;
  googleAnalyticsId?: string; // Optional direct GA4 ID (G-XXXXXXX)
  googleSearchConsole?: string; // e.g. "google-site-verification=..."
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string;
  allowIndexing: boolean; // true = index, follow; false = noindex, nofollow
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  customHeadCode?: string;
  customBodyCode?: string;
}

export interface SiteSettings {
  cms_content?: Record<string, any>;
  settings_identity?: Record<string, any>;
  settings_rental?: Record<string, any>;
  settings_system?: Record<string, any>;
  settings_seo?: SeoSettings;
  settings_profile?: Record<string, any>;
  [key: string]: any;
}

export const DEFAULT_SEO_SETTINGS: SeoSettings = {
  googleTagId: "GTM-K7CVNBTS",
  googleTagEnabled: true,
  googleAnalyticsId: "",
  googleSearchConsole: "x6PyptfUZpTT1LWFaEJEzgoTPkTt3_4s9j48E-ZJmdI",
  metaTitle: "Maison Tourny — Bureaux Privatifs, Open Space & Salles de Réunion à Bordeaux",
  metaDescription:
    "Maison Tourny : bureaux privatifs sur mesure, 30 postes en open space (dès 199€ HT/mois), 3 salles de réunion, cuisines, espaces chill et salle de sport au cœur de Bordeaux Tourny.",
  metaKeywords:
    "coworking bordeaux tourny, bureaux privatifs bordeaux, open space bordeaux, salle de reunion bordeaux, maison tourny, coworking salle de sport bordeaux",
  canonicalUrl: "https://maisontourny.fr",
  allowIndexing: true,
  ogTitle: "Maison Tourny — Bureaux Privatifs & Coworking Bordeaux Tourny",
  ogDescription:
    "Escalier monumental, façade historique, bureaux privatifs sur devis, 30 postes open space, 3 salles de réunion, cuisines, chill-out & salle de sport.",
  ogImage: "/images/tourny/building/facade-front.png",
  customHeadCode: "",
  customBodyCode: ""
};

/**
 * Safely parse SEO settings whether passed as an object or a JSON string.
 */
export function parseSeoObject(input: any): Partial<SeoSettings> {
  if (!input) return {};
  if (typeof input === "string") {
    try {
      const parsed = JSON.parse(input);
      if (parsed && typeof parsed === "object") return parsed;
    } catch {
      return {};
    }
  }
  if (typeof input === "object") return input;
  return {};
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  cms_content: {
    heroBadge: "Coworking & Bureaux Privatifs · Bordeaux Tourny",
    heroBadge_en: "High-end Coworking & Private Offices · Bordeaux Tourny",
    heroDesc:
      "Un hôtel particulier d'exception alliant bureaux privatifs sur mesure, 30 postes open space, 3 salles de réunion et espaces de vie partagés avec salle de sport.",
    heroDesc_en:
      "An iconic Bordeaux building combining bespoke private offices, 30 open-space desks, 3 meeting rooms, and shared kitchens, chill-out lounges & a private gym.",
    office17Price: "Sur devis",
    office25Price: "Sur devis",
    openSpacePrice: "199€ / 250€ HT"
  },
  settings_identity: {
    agencyName: "MAISON TOURNY",
    tagline: "Private Offices, Coworking & Meeting Rooms in Bordeaux Tourny",
    paulPhone: "+33 5 56 00 22 10",
    edgarPhone: "+33 7 81 96 83 95",
    agencyEmail: "contact@maisontourny.fr",
    officeAddress: "Quartier Tourny, 33000 Bordeaux",
    officeHours:
      "Monday - Friday: 08:30 AM - 07:00 PM | Saturday: By Appointment (Residents 24/7)",
    siret: "944 393 487 00011",
    licenseCPI: "CPI33012023000000128 · CCI Bordeaux Gironde",
    guarantee: "Galian Assurances — 120 000 € / Allianz Pro"
  },
  settings_rental: {
    office17Rate: "On Request (tailored pricing)",
    office25Rate: "On Request (tailored pricing)",
    openSpaceRate: "€199 excl. VAT/mo (first 10 desks) · €250 excl. VAT/mo (remaining 20)",
    nomadRate: "€20 excl. VAT full day / €10 excl. VAT half-day",
    meetingRate: "Small rooms: €120/€200 excl. VAT · Large wooden table: €150/€220 excl. VAT",
    vatRate: "20%",
    depositRule: "2 months rent excl. VAT (Tailored on private offices)",
    noticePeriod: "Flexible terms for open space · Tailored for private offices",
    parkingPolicy: "Kitchens, chill-out lounges & private gym included for every member"
  },
  settings_system: {
    metaTitle: "Maison Tourny — Private Offices & Coworking Bordeaux Tourny",
    instagramAccount: "@maisontourny",
    gpsCoordinates: "44.8442° N, 0.5786° W (Place des Quinconces / Tourny)",
    leadDispatcherEmail: "admin@maisontourny.fr"
  },
  settings_seo: DEFAULT_SEO_SETTINGS,
  settings_profile: {
    adminName: "Maison Tourny Team",
    adminEmail: "admin@maisontourny.fr"
  }
};

const SETTINGS_FILE_PATH = path.join(process.cwd(), "src", "data", "site_settings.json");

let memoryCache: SiteSettings | null = null;
let memoryCacheMtime = 0;

/**
 * Load settings from local disk or default fallback.
 */
export function getLocalSettings(): SiteSettings {
  try {
    if (fs.existsSync(SETTINGS_FILE_PATH)) {
      const mtime = fs.statSync(SETTINGS_FILE_PATH).mtimeMs;
      if (memoryCache && memoryCacheMtime === mtime) {
        return memoryCache;
      }
      const raw = fs.readFileSync(SETTINGS_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      const safeParsedSeo = parseSeoObject(parsed.settings_seo);
      const resolved: SiteSettings = {
        ...DEFAULT_SITE_SETTINGS,
        ...parsed,
        settings_seo: {
          ...DEFAULT_SEO_SETTINGS,
          ...safeParsedSeo
        }
      };
      memoryCache = resolved;
      memoryCacheMtime = mtime;
      return resolved;
    }
  } catch (err) {
    console.error("Failed to read site_settings.json:", err);
  }

  if (memoryCache) return memoryCache;

  const fallback: SiteSettings = { ...DEFAULT_SITE_SETTINGS };
  memoryCache = fallback;
  return fallback;
}

/**
 * Save settings to disk and memory cache.
 */
export function persistLocalSettings(newSettings: Partial<SiteSettings>): SiteSettings {
  const current = getLocalSettings();
  const safeCurrentSeo = parseSeoObject(current.settings_seo);
  const safeNewSeo = parseSeoObject(newSettings.settings_seo);

  const merged: SiteSettings = {
    ...current,
    ...newSettings,
    settings_seo: {
      ...DEFAULT_SEO_SETTINGS,
      ...safeCurrentSeo,
      ...safeNewSeo
    },
    updatedAt: new Date().toISOString()
  };

  memoryCache = merged;

  try {
    const dir = path.dirname(SETTINGS_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(SETTINGS_FILE_PATH, JSON.stringify(merged, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write site_settings.json:", err);
  }

  return merged;
}

/**
 * Get full settings (attempts OVH bridge when available, falling back to local file).
 */
export async function getSiteSettingsAsync(): Promise<{
  settings: SiteSettings;
  source: string;
}> {
  const local = getLocalSettings();

  if (isOvhBridgeConfigured()) {
    try {
      const ovhRes = await fetchOvhSettings();
      if (ovhRes.success && ovhRes.settings && typeof ovhRes.settings === "object") {
        const safeLocalSeo = parseSeoObject(local.settings_seo);
        const safeRemoteSeo = parseSeoObject(ovhRes.settings.settings_seo);

        const merged: SiteSettings = {
          ...local,
          ...ovhRes.settings,
          settings_seo: {
            ...DEFAULT_SEO_SETTINGS,
            ...safeLocalSeo,
            ...safeRemoteSeo
          }
        };
        memoryCache = merged;
        try {
          fs.writeFileSync(SETTINGS_FILE_PATH, JSON.stringify(merged, null, 2), "utf-8");
        } catch (writeErr) {
          console.warn("Failed to update site_settings.json with remote OVH data:", writeErr);
        }
        return { settings: merged, source: "ovh_mysql" };
      }
    } catch (err) {
      console.warn("Could not fetch remote settings from OVH, using local:", err);
    }
  }

  return { settings: local, source: "local_storage" };
}

/**
 * Save settings (both to local file and OVH MySQL bridge).
 */
export async function saveSiteSettingsAsync(
  newSettings: Partial<SiteSettings>
): Promise<{ settings: SiteSettings; syncedWithOvh: boolean }> {
  const localMerged = persistLocalSettings(newSettings);

  let syncedWithOvh = false;
  if (isOvhBridgeConfigured()) {
    try {
      const ovhRes = await saveOvhSettingsBulk(newSettings);
      syncedWithOvh = Boolean(ovhRes.success);
    } catch (err) {
      console.warn("Could not push settings to OVH MySQL bridge:", err);
    }
  }

  return { settings: localMerged, syncedWithOvh };
}
