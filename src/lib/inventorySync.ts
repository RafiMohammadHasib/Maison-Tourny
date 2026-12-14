import fs from "fs";
import path from "path";
import { Lead, getLeads, saveLeads } from "@/lib/leads";
import { SPACES, SpaceItem } from "@/data/spaces";
import {
  fetchOvhLeads,
  fetchOvhSetting,
  fetchOvhSpaces,
  isOvhBridgeConfigured
} from "@/lib/ovhBridge";

export interface TenantRecord {
  id: string;
  leadId?: string;
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  spaceAssigned: string;
  workstations: number;
  parkingBays: string;
  badgeIds: string[];
  leaseStart: string;
  monthlyRent: string;
  status: "active" | "onboarding" | "notice";
  isFromWonLead: boolean;
}

export type AdminSpaceCategory = "private" | "open" | "meeting" | "shared" | "parking";

export interface SpaceInventoryRecord {
  id: string;
  slug?: string;
  name: string;
  name_fr?: string;
  name_en?: string;
  name_es?: string;
  category: AdminSpaceCategory;
  hiddenOnWebsite?: boolean;
  area: string;
  area_fr?: string;
  area_en?: string;
  area_es?: string;
  capacity: string;
  capacity_fr?: string;
  capacity_en?: string;
  capacity_es?: string;
  price: string;
  price_fr?: string;
  price_en?: string;
  price_es?: string;
  tax?: string;
  tax_fr?: string;
  tax_en?: string;
  tax_es?: string;
  period: string;
  period_fr?: string;
  period_en?: string;
  period_es?: string;
  hourlyRate_fr?: string;
  hourlyRate_en?: string;
  hourlyRate_es?: string;
  note?: string;
  note_fr?: string;
  note_en?: string;
  note_es?: string;
  onRequest?: boolean;
  bookingMode?: "tour-only" | "tydeck-and-visit";
  tydeckUrl?: string;
  status: "available" | "limited" | "occupied";
  statusText: string;
  statusText_fr?: string;
  statusText_en?: string;
  statusText_es?: string;
  image: string;
  gallery?: string[];
  parkingIncluded: boolean;
  features: string[];
  features_fr?: string[];
  features_en?: string[];
  features_es?: string[];
  highlight?: string;
  highlight_fr?: string;
  highlight_en?: string;
  highlight_es?: string;
  description?: string;
  description_fr?: string;
  description_en?: string;
  description_es?: string;
  currentTenant?: {
    name: string;
    company: string;
    email: string;
    phone: string;
    leaseStart: string;
    leadId?: string;
  };
  activeBookings?: {
    leadId: string;
    name: string;
    company: string;
    date: string;
    slot?: string;
  }[];
  sortOrder?: number;
  deleted?: boolean;
}

const SPACES_CUSTOM_PATH = path.join(process.cwd(), "src", "data", "spaces_custom.json");

export function getCustomSpaceOverrides(): Record<string, Partial<SpaceInventoryRecord>> {
  try {
    if (fs.existsSync(SPACES_CUSTOM_PATH)) {
      const content = fs.readFileSync(SPACES_CUSTOM_PATH, "utf-8");
      const parsed = JSON.parse(content);
      return parsed && typeof parsed === "object" ? parsed : {};
    }
  } catch (err) {
    console.warn("Could not read spaces_custom.json:", err);
  }
  return {};
}

export function saveCustomSpaceOverride(
  id: string,
  updates: Partial<SpaceInventoryRecord>
): Partial<SpaceInventoryRecord> {
  try {
    const all = getCustomSpaceOverrides();
    all[id] = { ...(all[id] || {}), ...updates, id, deleted: false };
    fs.writeFileSync(SPACES_CUSTOM_PATH, JSON.stringify(all, null, 2), "utf-8");
    return all[id];
  } catch (err) {
    console.error("Could not write to spaces_custom.json:", err);
    return updates;
  }
}

export function removeCustomSpace(id: string): boolean {
  try {
    const all = getCustomSpaceOverrides();
    if (SPACES.some((s) => s.id === id)) {
      all[id] = { ...(all[id] || {}), id, deleted: true };
    } else {
      delete all[id];
    }
    fs.writeFileSync(SPACES_CUSTOM_PATH, JSON.stringify(all, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Could not delete from spaces_custom.json:", err);
  }
  return false;
}

function mapWebsiteCategoryToAdmin(cat: SpaceItem["category"]): AdminSpaceCategory {
  switch (cat) {
    case "private-office":
      return "private";
    case "open-space":
      return "open";
    case "meeting-room":
      return "meeting";
    case "common-areas":
      return "shared";
  }
}

function mapAdminCategoryToWebsite(cat: AdminSpaceCategory): SpaceItem["category"] {
  switch (cat) {
    case "private":
      return "private-office";
    case "open":
      return "open-space";
    case "meeting":
      return "meeting-room";
    case "shared":
    case "parking":
    default:
      return "common-areas";
  }
}

function formatPriceDisplay(space: SpaceItem, lang: "fr" | "en" | "es"): string {
  const amount = space.pricing.amount[lang];
  const tax = space.pricing.tax[lang];
  return tax ? `${amount} ${tax}` : amount;
}

function stripTaxSuffix(rawPrice: string): string {
  return rawPrice
    .replace(/\s*(HT|excl\.?\s*VAT|\+?\s*IVA)\s*$/i, "")
    .trim();
}

function inferTaxLabels(rec: SpaceInventoryRecord, isOnRequest: boolean): { fr: string; en: string; es: string } {
  if (isOnRequest) return { fr: "", en: "", es: "" };
  const raw = (rec.price_fr || rec.price || "").toLowerCase();
  if (
    raw.includes("inclus") ||
    raw.includes("included") ||
    raw.includes("tydeck") ||
    raw.includes("live") ||
    !raw.includes("€")
  ) {
    return {
      fr: rec.tax_fr ?? "",
      en: rec.tax_en ?? "",
      es: rec.tax_es ?? ""
    };
  }
  return {
    fr: rec.tax_fr ?? (rec.tax || "HT"),
    en: rec.tax_en ?? "excl. VAT",
    es: rec.tax_es ?? "+ IVA"
  };
}

function spaceItemToInventoryRecord(space: SpaceItem): SpaceInventoryRecord {
  const cat = mapWebsiteCategoryToAdmin(space.category);
  return {
    id: space.id,
    slug: space.slug,
    name: space.name.fr,
    name_fr: space.name.fr,
    name_en: space.name.en,
    name_es: space.name.es,
    category: cat,
    hiddenOnWebsite: Boolean(space.hiddenOnWebsite),
    area: space.area?.fr || "",
    area_fr: space.area?.fr || "",
    area_en: space.area?.en || "",
    area_es: space.area?.es || "",
    capacity: space.capacity.fr,
    capacity_fr: space.capacity.fr,
    capacity_en: space.capacity.en,
    capacity_es: space.capacity.es,
    price: formatPriceDisplay(space, "fr"),
    price_fr: space.pricing.amount.fr,
    price_en: space.pricing.amount.en,
    price_es: space.pricing.amount.es,
    tax: space.pricing.tax.fr,
    tax_fr: space.pricing.tax.fr,
    tax_en: space.pricing.tax.en,
    tax_es: space.pricing.tax.es,
    period: space.pricing.period.fr,
    period_fr: space.pricing.period.fr,
    period_en: space.pricing.period.en,
    period_es: space.pricing.period.es,
    hourlyRate_fr: space.pricing.hourlyRate?.fr,
    hourlyRate_en: space.pricing.hourlyRate?.en,
    hourlyRate_es: space.pricing.hourlyRate?.es,
    note: space.pricing.note?.fr,
    note_fr: space.pricing.note?.fr,
    note_en: space.pricing.note?.en,
    note_es: space.pricing.note?.es,
    onRequest: Boolean(space.pricing.onRequest),
    bookingMode: space.bookingMode,
    tydeckUrl: space.tydeckUrl,
    status: space.availability.available > 0 ? "available" : "occupied",
    statusText: space.availability.status.fr,
    statusText_fr: space.availability.status.fr,
    statusText_en: space.availability.status.en,
    statusText_es: space.availability.status.es,
    image: space.image,
    gallery: space.gallery,
    parkingIncluded: false,
    features: space.features.fr,
    features_fr: space.features.fr,
    features_en: space.features.en,
    features_es: space.features.es,
    highlight: space.highlight.fr,
    highlight_fr: space.highlight.fr,
    highlight_en: space.highlight.en,
    highlight_es: space.highlight.es,
    description: space.description.fr,
    description_fr: space.description.fr,
    description_en: space.description.en,
    description_es: space.description.es
  };
}

export function toWebsiteSpaceItem(rec: SpaceInventoryRecord): SpaceItem {
  const category = mapAdminCategoryToWebsite(rec.category);
  const priceBase = stripTaxSuffix(rec.price || "");
  const isOnRequest =
    typeof rec.onRequest === "boolean"
      ? rec.onRequest
      : /devis|request|consultar/i.test(priceBase);
  const taxLabels = inferTaxLabels(rec, isOnRequest);

  const amountFr = rec.price_fr ? stripTaxSuffix(rec.price_fr) : priceBase || "Sur devis";
  const amountEn = rec.price_en ? stripTaxSuffix(rec.price_en) : priceBase || "On Request";
  const amountEs = rec.price_es ? stripTaxSuffix(rec.price_es) : priceBase || "A consultar";

  const statusAvailable = rec.status === "occupied" ? 0 : 1;
  const badgeClass =
    rec.status === "occupied"
      ? "bg-rose-100 text-rose-800 border-rose-300"
      : rec.status === "limited"
      ? "bg-amber-100 text-amber-800 border-amber-300"
      : "bg-emerald-100 text-emerald-800 border-emerald-300";

  return {
    id: rec.id,
    slug: rec.slug || rec.id,
    name: {
      fr: rec.name_fr || rec.name,
      en: rec.name_en || rec.name,
      es: rec.name_es || rec.name_en || rec.name
    },
    category,
    ...(rec.hiddenOnWebsite ? { hiddenOnWebsite: true } : {}),
    area: {
      fr: rec.area_fr || rec.area || "",
      en: rec.area_en || rec.area || "",
      es: rec.area_es || rec.area || ""
    },
    capacity: {
      fr: rec.capacity_fr || rec.capacity || "",
      en: rec.capacity_en || rec.capacity || "",
      es: rec.capacity_es || rec.capacity || ""
    },
    pricing: {
      onRequest: isOnRequest,
      amount: {
        fr: amountFr,
        en: amountEn,
        es: amountEs
      },
      tax: taxLabels,
      period: {
        fr: rec.period_fr || rec.period || "",
        en: rec.period_en || rec.period || "",
        es: rec.period_es || rec.period || ""
      },
      ...(rec.hourlyRate_fr || rec.hourlyRate_en || rec.hourlyRate_es
        ? {
            hourlyRate: {
              fr: rec.hourlyRate_fr || rec.hourlyRate_en || "",
              en: rec.hourlyRate_en || rec.hourlyRate_fr || "",
              es: rec.hourlyRate_es || rec.hourlyRate_en || rec.hourlyRate_fr || ""
            }
          }
        : {}),
      ...(rec.note || rec.note_fr || rec.note_en
        ? {
            note: {
              fr: rec.note_fr || rec.note || "",
              en: rec.note_en || rec.note || "",
              es: rec.note_es || rec.note_en || rec.note || ""
            }
          }
        : {})
    },
    bookingMode: rec.bookingMode || (rec.tydeckUrl ? "tydeck-and-visit" : "tour-only"),
    ...(rec.tydeckUrl ? { tydeckUrl: rec.tydeckUrl } : {}),
    availability: {
      total: 1,
      available: statusAvailable,
      status: {
        fr: rec.statusText_fr || rec.statusText || "Disponible",
        en: rec.statusText_en || rec.statusText || "Available",
        es: rec.statusText_es || rec.statusText || "Disponible"
      },
      badgeClass
    },
    image: rec.image || "/images/tourny/private-offices/office-1.png",
    ...(rec.gallery ? { gallery: rec.gallery } : {}),
    features: {
      fr: rec.features_fr || rec.features || [],
      en: rec.features_en || rec.features || [],
      es: rec.features_es || rec.features_en || rec.features || []
    },
    highlight: {
      fr: rec.highlight_fr || rec.highlight || rec.description_fr || rec.description || rec.name_fr || rec.name,
      en: rec.highlight_en || rec.highlight || rec.description_en || rec.description || rec.name_en || rec.name,
      es: rec.highlight_es || rec.highlight || rec.description_es || rec.description || rec.name_es || rec.name
    },
    description: {
      fr: rec.description_fr || rec.description || `${rec.name_fr || rec.name} — ${rec.capacity_fr || rec.capacity}`,
      en: rec.description_en || rec.description || `${rec.name_en || rec.name} — ${rec.capacity_en || rec.capacity}`,
      es: rec.description_es || rec.description || `${rec.name_es || rec.name} — ${rec.capacity_es || rec.capacity}`
    }
  };
}

// Fresh Maison Tourny system — starts with zero demo/legacy tenants
const BASE_TENANTS: TenantRecord[] = [];

export function getUnifiedTenants(providedLeads?: Lead[]): TenantRecord[] {
  const leads = providedLeads || getLeads();
  const wonLeads = leads.filter((l) => l.status === "won");

  const crmTenants: TenantRecord[] = wonLeads.map((lead, idx) => {
    let spaceName = "Bureau Privatif — Maison Tourny";
    let rentStr = "Sur devis";
    let workstations = lead.workstationCount || 1;
    let badgeAccess = "Badge RFID 24/7";

    if (lead.type === "private-office") {
      spaceName = lead.officeSize || "Bureau Privatif Sur-Mesure";
      rentStr = "Sur devis";
      workstations = lead.workstationCount || 4;
    } else if (lead.type === "open-space") {
      workstations = lead.workstationCount || 1;
      spaceName = `Open Space — Poste Résident (${workstations} poste${workstations > 1 ? "s" : ""})`;
      rentStr = `${workstations * 250} € HT / mois`;
    } else if (lead.type === "meeting-room") {
      spaceName = `Salle de Réunion (${lead.date ? "Réservée le " + lead.date : "Session Confirmée"})`;
      rentStr = lead.timeSlot === "full-day" ? "200 € HT (Journée)" : "120 € HT (Demi-journée)";
      workstations = lead.attendees || 8;
      badgeAccess = "Accès Invité";
    }

    const badgeNum = String(idx + 1).padStart(3, "0");

    return {
      id: `TEN-${lead.id.replace(/^(MC|MT)-2026-/, "")}`,
      leadId: lead.id,
      name: lead.name,
      company: lead.company || lead.name,
      role:
        lead.type === "private-office"
          ? "Résident Bureau Privatif"
          : lead.type === "open-space"
          ? "Résident Open Space"
          : "Client Salle de Réunion",
      email: lead.email,
      phone: lead.phone,
      spaceAssigned: spaceName,
      workstations,
      parkingBays: badgeAccess,
      badgeIds: [`BADGE-MT-${badgeNum}`],
      leaseStart: lead.date || lead.createdAt.split("T")[0],
      monthlyRent: rentStr,
      status: "active",
      isFromWonLead: true
    };
  });

  return [...BASE_TENANTS, ...crmTenants];
}

export interface SpaceMergeOptions {
  customOverrides?: Record<string, Partial<SpaceInventoryRecord>> | null;
  ovhSpaces?: SpaceInventoryRecord[] | null;
}

function cleanNonEmptySpacePatch(sp: Partial<SpaceInventoryRecord>): Partial<SpaceInventoryRecord> {
  const patch: Partial<SpaceInventoryRecord> = {};
  for (const [key, value] of Object.entries(sp)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value) && value.length === 0) continue;
    (patch as Record<string, unknown>)[key] = value;
  }
  return patch;
}

function mergeAllSpaceOverrides(
  mergeOptions?: SpaceMergeOptions
): Record<string, Partial<SpaceInventoryRecord>> {
  const merged: Record<string, Partial<SpaceInventoryRecord>> = { ...getCustomSpaceOverrides() };

  if (mergeOptions?.ovhSpaces && Array.isArray(mergeOptions.ovhSpaces)) {
    for (const ovhSp of mergeOptions.ovhSpaces) {
      if (!ovhSp?.id) continue;
      if (merged[ovhSp.id]?.deleted || mergeOptions.customOverrides?.[ovhSp.id]?.deleted) {
        continue;
      }
      merged[ovhSp.id] = {
        ...(merged[ovhSp.id] || {}),
        ...cleanNonEmptySpacePatch(ovhSp),
        deleted: false
      };
    }
  }

  if (mergeOptions?.customOverrides && typeof mergeOptions.customOverrides === "object") {
    for (const [id, ov] of Object.entries(mergeOptions.customOverrides)) {
      if (!ov || typeof ov !== "object") continue;
      merged[id] = {
        ...(merged[id] || {}),
        ...cleanNonEmptySpacePatch(ov),
        ...(ov.deleted !== undefined ? { deleted: ov.deleted } : {})
      };
    }
  }

  return merged;
}

function leadMatchesSpaceNames(l: Lead, id: string, nameFr: string, nameEn: string): boolean {
  const target = `${l.officeSize || ""} ${l.source || ""}`.toLowerCase();
  return Boolean(
    (id && target.includes(id.toLowerCase())) ||
      (nameFr && target.includes(nameFr.toLowerCase())) ||
      (nameEn && target.includes(nameEn.toLowerCase()))
  );
}

export function getUnifiedSpaces(
  providedLeads?: Lead[],
  mergeOptions?: SpaceMergeOptions
): SpaceInventoryRecord[] {
  const leads = providedLeads || getLeads();
  const wonLeads = leads.filter((l) => l.status === "won");
  const customOverrides = mergeAllSpaceOverrides(mergeOptions);

  const wonPrivateLeads = wonLeads.filter((l) => l.type === "private-office");
  const wonOpenSpaceLeads = wonLeads.filter((l) => l.type === "open-space");
  const wonDesksCount = wonOpenSpaceLeads.reduce((acc, l) => acc + (l.workstationCount || 1), 0);
  const wonMeetingLeads = wonLeads.filter((l) => l.type === "meeting-room");

  const baseSpaces: SpaceInventoryRecord[] = SPACES.map((space) => spaceItemToInventoryRecord(space));

  // 1. Merge custom overrides from persistent disk & OVH MySQL storage
  const spaces: SpaceInventoryRecord[] = [];

  for (const base of baseSpaces) {
    const override = customOverrides[base.id];
    if (override?.deleted) {
      continue;
    }
    if (override) {
      spaces.push({ ...base, ...override });
    } else {
      spaces.push(base);
    }
  }

  // Append newly created spaces from Admin
  for (const [id, customSpace] of Object.entries(customOverrides)) {
    if (!baseSpaces.some((b) => b.id === id) && !customSpace.deleted) {
      const rec: SpaceInventoryRecord = {
        id,
        slug: customSpace.slug || id,
        name: customSpace.name || "Nouvel Espace",
        name_fr: customSpace.name_fr || customSpace.name || "Nouvel Espace",
        name_en: customSpace.name_en || customSpace.name || "New Space",
        name_es: customSpace.name_es || customSpace.name || "Nuevo Espacio",
        category: customSpace.category || "private",
        hiddenOnWebsite: customSpace.hiddenOnWebsite,
        area: customSpace.area || "Sur mesure",
        area_fr: customSpace.area_fr || customSpace.area || "Sur mesure",
        area_en: customSpace.area_en || customSpace.area || "Tailored suite",
        area_es: customSpace.area_es || customSpace.area || "A medida",
        capacity: customSpace.capacity || "Sur demande",
        capacity_fr: customSpace.capacity_fr || customSpace.capacity || "Sur demande",
        capacity_en: customSpace.capacity_en || customSpace.capacity || "On request",
        capacity_es: customSpace.capacity_es || customSpace.capacity || "Bajo consulta",
        price: customSpace.price || "Sur devis",
        price_fr: customSpace.price_fr || customSpace.price || "Sur devis",
        price_en: customSpace.price_en || customSpace.price || "On Request",
        price_es: customSpace.price_es || customSpace.price || "A consultar",
        tax: customSpace.tax || "",
        period: customSpace.period || "Tarif personnalisé",
        period_fr: customSpace.period_fr || customSpace.period || "Tarif personnalisé",
        period_en: customSpace.period_en || customSpace.period || "Tailored pricing",
        period_es: customSpace.period_es || customSpace.period || "Tarifa personalizada",
        onRequest: customSpace.onRequest,
        bookingMode: customSpace.bookingMode || "tour-only",
        tydeckUrl: customSpace.tydeckUrl,
        status: customSpace.status || "available",
        statusText: customSpace.statusText || "Disponible à la visite",
        statusText_fr: customSpace.statusText_fr || customSpace.statusText || "Disponible à la visite",
        statusText_en: customSpace.statusText_en || "Available for tour",
        statusText_es: customSpace.statusText_es || "Disponible para visitar",
        image: customSpace.image || "/images/tourny/private-offices/office-1.png",
        parkingIncluded: Boolean(customSpace.parkingIncluded),
        currentTenant: customSpace.currentTenant,
        features: customSpace.features || [
          "Cuisines, salon chill & salle de sport inclus",
          "Fibre optique dédiée",
          "Accès sécurisé 24/7"
        ],
        features_fr: customSpace.features_fr || customSpace.features,
        features_en: customSpace.features_en,
        features_es: customSpace.features_es,
        activeBookings: customSpace.activeBookings
      };

      spaces.push(rec);
    }
  }

  // 2. Apply real-time CRM won-lead occupancy & booking overlays AFTER catalog/OVH merge
  const leadMatchesRec = (l: Lead, rec: SpaceInventoryRecord) =>
    leadMatchesSpaceNames(l, rec.id, rec.name_fr || rec.name, rec.name_en || rec.name);

  const privateCatalog = spaces.filter((s) => s.category === "private");
  const unmatchedWonPrivateLeads = wonPrivateLeads.filter(
    (l) => !privateCatalog.some((rec) => leadMatchesRec(l, rec))
  );

  const meetingCatalog = spaces.filter((s) => s.category === "meeting");
  const unmatchedWonMeetingLeads = wonMeetingLeads.filter(
    (l) => !meetingCatalog.some((rec) => leadMatchesRec(l, rec))
  );

  let privateSlotIndex = 0;

  return spaces.map((rec) => {
    const updated: SpaceInventoryRecord = { ...rec };

    if (updated.category === "private") {
      const currentPrivateIdx = privateSlotIndex++;
      const matchedLead =
        wonPrivateLeads.find((l) => leadMatchesRec(l, updated)) ||
        (currentPrivateIdx === 0 ? unmatchedWonPrivateLeads[0] : undefined);

      if (matchedLead) {
        const company = matchedLead.company || matchedLead.name;
        updated.status = "occupied";
        updated.statusText = `Réservé & Occupé par ${company}`;
        updated.statusText_fr = `Réservé & Occupé par ${company}`;
        updated.statusText_en = `Booked & Occupied by ${company}`;
        updated.statusText_es = `Reservado y ocupado por ${company}`;
        updated.currentTenant = {
          name: matchedLead.name,
          company,
          email: matchedLead.email,
          phone: matchedLead.phone,
          leaseStart: matchedLead.date || matchedLead.createdAt.split("T")[0],
          leadId: matchedLead.id
        };
      }
    }

    if (updated.id === "open-space-monthly" && wonDesksCount > 0) {
      const occupiedDesks = Math.min(30, wonDesksCount);
      const freeDesks = Math.max(0, 30 - occupiedDesks);

      updated.capacity = `30 postes au total (${occupiedDesks} occupés / ${freeDesks} libres)`;
      updated.capacity_fr = `30 postes au total (${occupiedDesks} occupés / ${freeDesks} libres)`;
      updated.capacity_en = `30 desks total (${occupiedDesks} occupied / ${freeDesks} free)`;
      updated.capacity_es = `30 puestos totales (${occupiedDesks} ocupados / ${freeDesks} libres)`;

      updated.status = freeDesks === 0 ? "occupied" : freeDesks <= 5 ? "limited" : "available";
      updated.statusText = freeDesks === 0 ? "Complet (30/30 postes occupés)" : `${freeDesks} postes disponibles`;
      updated.statusText_fr = freeDesks === 0 ? "Complet (30/30 postes occupés)" : `${freeDesks} postes disponibles`;
      updated.statusText_en = freeDesks === 0 ? "Fully booked (30/30 occupied)" : `${freeDesks} desks available`;
      updated.statusText_es = freeDesks === 0 ? "Completo (30/30 ocupados)" : `${freeDesks} puestos disponibles`;

      const primaryOpen = wonOpenSpaceLeads[0];
      if (primaryOpen) {
        updated.currentTenant = {
          name: primaryOpen.name,
          company: primaryOpen.company || primaryOpen.name,
          email: primaryOpen.email,
          phone: primaryOpen.phone,
          leaseStart: primaryOpen.date || primaryOpen.createdAt.split("T")[0],
          leadId: primaryOpen.id
        };
      }
    }

    if (updated.category === "meeting" && wonMeetingLeads.length > 0) {
      const roomMatches = wonMeetingLeads.filter((l) => leadMatchesRec(l, updated));
      const assigned =
        roomMatches.length > 0
          ? roomMatches
          : updated.id === "meeting-room-small-1"
          ? unmatchedWonMeetingLeads
          : [];
      if (assigned.length > 0) {
        const primary = assigned[0];
        updated.status = "occupied";
        updated.statusText = `Réservée (${assigned.length} réservation${assigned.length > 1 ? "s" : ""})`;
        updated.statusText_fr = updated.statusText;
        updated.statusText_en = `Booked (${assigned.length} reservation${assigned.length > 1 ? "s" : ""})`;
        updated.statusText_es = `Reservada (${assigned.length} reserva${assigned.length > 1 ? "s" : ""})`;
        updated.currentTenant = {
          name: primary.name,
          company: primary.company || primary.name,
          email: primary.email,
          phone: primary.phone,
          leaseStart: primary.date || primary.createdAt.split("T")[0],
          leadId: primary.id
        };
        updated.activeBookings = assigned.map((m) => ({
          leadId: m.id,
          name: m.name,
          company: m.company || m.name,
          date: m.date || m.createdAt.split("T")[0],
          slot: m.timeSlot === "full-day" ? "Journée entière" : "Demi-journée"
        }));
      }
    }

    return updated;
  });
}

export function getPublicWebsiteSpaces(
  providedLeads?: Lead[],
  mergeOptions?: SpaceMergeOptions
): SpaceItem[] {
  return getUnifiedSpaces(providedLeads, mergeOptions)
    .filter((s) => !s.hiddenOnWebsite)
    .map(toWebsiteSpaceItem);
}

export function computeInventoryMetrics(spaces: SpaceInventoryRecord[], providedLeads?: Lead[]) {
  const leads = providedLeads || getLeads();
  const tenants = getUnifiedTenants(leads);

  const privateOffices = spaces.filter((s) => s.category === "private");
  const availableSuitesCount = privateOffices.filter((s) => s.status === "available" && !s.hiddenOnWebsite).length;
  const totalSuitesCount = privateOffices.filter((s) => !s.hiddenOnWebsite).length;

  const meetingRooms = spaces.filter((s) => s.category === "meeting");
  const availableMeetingRooms = meetingRooms.filter((s) => s.status === "available").length;
  const totalMeetingRooms = meetingRooms.length;

  const sharedSpacesCount = spaces.filter((s) => s.category === "shared").length;

  const wonOpenSpaceLeads = leads.filter((l) => l.status === "won" && l.type === "open-space");
  const wonOpenDesks = wonOpenSpaceLeads.reduce((acc, l) => acc + (l.workstationCount || 1), 0);
  const openSpaceOccupiedCount = Math.min(30, wonOpenDesks);

  const residentMembersCount = tenants
    .filter((t) => !t.spaceAssigned.toLowerCase().includes("salle") && !t.spaceAssigned.toLowerCase().includes("réunion"))
    .reduce((acc, t) => acc + (t.workstations || 1), 0);

  return {
    availableSuitesCount,
    totalSuitesCount,
    availablePrivateOffices: availableSuitesCount,
    totalPrivateOffices: totalSuitesCount,
    availableMeetingRooms,
    totalMeetingRooms,
    sharedSpacesCount,
    totalSpacesCount: spaces.length,
    activeTenantsCount: tenants.length,
    openSpaceOccupiedCount,
    occupiedDesks: openSpaceOccupiedCount,
    totalDesks: 30,
    residentMembersCount,
    occupiedDesksCount: residentMembersCount,
    assignedParkingBays: 0,
    totalParkingBays: 0,
    totalCourtyardBays: 0,
    assignedCourtyardBays: 0
  };
}

export function getInventoryMetrics(
  providedLeads?: Lead[],
  mergeOptions?: SpaceMergeOptions
) {
  const leads = providedLeads || getLeads();
  const spaces = getUnifiedSpaces(leads, mergeOptions);
  return computeInventoryMetrics(spaces, leads);
}

/**
 * Load live unified spaces inventory & CRM metrics by merging OVH MySQL
 * (`mc_leads`, `mc_spaces`, `mc_settings.spaces_custom_map`) with local catalog & overrides.
 */
export async function getLiveMergedSpacesContext() {
  let leads = getLeads();
  let ovhSpaces: SpaceInventoryRecord[] | null = null;
  let customOverrides: Record<string, Partial<SpaceInventoryRecord>> | null = null;
  let source: "ovh_mysql" | "local_cache" = "local_cache";

  if (isOvhBridgeConfigured()) {
    const [leadsRes, spacesRes, mapRes] = await Promise.allSettled([
      fetchOvhLeads(),
      fetchOvhSpaces(),
      fetchOvhSetting("spaces_custom_map")
    ]);

    if (
      leadsRes.status === "fulfilled" &&
      leadsRes.value.success &&
      Array.isArray(leadsRes.value.leads)
    ) {
      leads = leadsRes.value.leads;
      saveLeads(leads);
      source = "ovh_mysql";
    }

    if (
      spacesRes.status === "fulfilled" &&
      spacesRes.value.success &&
      Array.isArray(spacesRes.value.spaces)
    ) {
      ovhSpaces = spacesRes.value.spaces;
      source = "ovh_mysql";
    }

    if (
      mapRes.status === "fulfilled" &&
      mapRes.value.success &&
      mapRes.value.value &&
      typeof mapRes.value.value === "object"
    ) {
      customOverrides = mapRes.value.value;
      source = "ovh_mysql";
    }
  }

  const mergeOptions: SpaceMergeOptions = { customOverrides, ovhSpaces };
  const spaces = getUnifiedSpaces(leads, mergeOptions);
  const publicSpaces = spaces.filter((s) => !s.hiddenOnWebsite).map(toWebsiteSpaceItem);
  const metrics = computeInventoryMetrics(spaces, leads);

  return {
    leads,
    spaces,
    publicSpaces,
    metrics,
    customOverrides,
    source
  };
}
