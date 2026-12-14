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
    "Maison Tourny : 15 bureaux privatifs sur mesure, 2 open spaces (30+ postes à 250€ HT/mois), 4 salles de réunion (dès 35€ HT/h), 3 cuisines, espaces chill et salle de sport au 30 Allées de Tourny à Bordeaux.",
  metaKeywords:
    "coworking bordeaux tourny, bureaux privatifs bordeaux, open space bordeaux, salle de reunion bordeaux, maison tourny, coworking salle de sport bordeaux",
  canonicalUrl: "https://maisontourny.fr",
  allowIndexing: true,
  ogTitle: "Maison Tourny — Bureaux Privatifs & Coworking Bordeaux Tourny",
  ogDescription:
    "Un sublime bâtiment du XVIIIe siècle de 900 m² composé de 15 bureaux privatifs, 2 open spaces, 4 salles de réunion, 3 cuisines et salle de sport au 30 Allées de Tourny.",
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
      "Un sublime bâtiment du XVIIIe siècle de 900 m² composé de 15 bureaux privatifs, 2 open spaces, 4 salles de réunion, 3 cuisines et salle de sport.",
    heroDesc_en:
      "A magnificent 18th-century, 900 sqm building featuring 15 private offices, 2 open spaces, 4 meeting rooms, 3 kitchens, and a private gym.",
    office17Price: "Sur devis",
    office25Price: "À partir de 35€ HT/h · 120€–380€",
    openSpacePrice: "250€ HT/mois · Pass 10€ / 20€ / 180€"
  },
  settings_identity: {
    agencyName: "MAISON TOURNY",
    tagline: "Private Offices, Coworking & Meeting Rooms in Bordeaux Tourny",
    paulPhone: "+33 5 56 00 22 10",
    edgarPhone: "+33 7 81 96 83 95",
    agencyEmail: "contact@maisontourny.fr",
    officeAddress: "30 Allées de Tourny, 33000 Bordeaux",
    officeHours:
      "Monday - Friday: 08:30 AM - 07:00 PM | Saturday: By Appointment (Residents 24/7)",
    siret: "944 393 487 00011",
    licenseCPI: "CPI33012023000000128 · CCI Bordeaux Gironde",
    guarantee: "Galian Assurances — 120 000 € / Allianz Pro"
  },
  settings_rental: {
    office17Rate: "On Request (tailored pricing)",
    office25Rate: "On Request (tailored pricing)",
    openSpaceRate: "€250 excl. VAT/mo · €10 half-day · €20 full day · €180 for 10 days",
    nomadRate: "€20 excl. VAT full day / €10 excl. VAT half-day / €180 pack of 10 days",
    meetingRate: "From €35 excl. VAT/hr · Half-day €120–€220 · Full day €200–€380",
    vatRate: "20%",
    depositRule: "2 months rent excl. VAT (Tailored on private offices)",
    noticePeriod: "Flexible terms for open space · Tailored for private offices",
    parkingPolicy: "Kitchens, chill-out lounges & private gym included for every member"
  },
  settings_system: {
    metaTitle: "Maison Tourny — Private Offices & Coworking Bordeaux Tourny",
    instagramAccount: "@maisontournybordeaux",
    gpsCoordinates: "44.8439° N, 0.5767° W (30 Allées de Tourny, Bordeaux)",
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
        // Auto-seed settings_seo into OVH MySQL if missing on a fresh database
        let remoteSeo = ovhRes.settings.settings_seo;
        if (!remoteSeo) {
          const initialSeo = parseSeoObject(local.settings_seo);
          const seedSeo: SeoSettings = { ...DEFAULT_SEO_SETTINGS, ...initialSeo };
          const seedRes = await saveOvhSetting("settings_seo", seedSeo);
          if (seedRes.success) {
            remoteSeo = seedSeo;
          }
        }

        const safeLocalSeo = parseSeoObject(local.settings_seo);
        const safeRemoteSeo = parseSeoObject(remoteSeo);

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
