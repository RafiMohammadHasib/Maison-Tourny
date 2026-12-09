import fs from "fs";
import path from "path";

export type LeadType = "private-office" | "open-space" | "meeting-room" | "entire-building" | "general";
export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "tour_scheduled"
  | "viewing"
  | "visited"
  | "negotiating"
  | "won"
  | "closed"
  | "lost";
export type LeadPriority = "urgent" | "high" | "normal";

export interface LeadNote {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  type: LeadType;
  officeSize?: string;
  budget?: string;
  teamSize?: string | number;
  workstationCount?: number;
  openSpacePlan?: "fixe" | "flexible";
  date?: string;
  timeSlot?: string;
  attendees?: number;
  meetingPurpose?: string;
  visitRequested: boolean;
  source: string; // e.g. "Book a Private Tour (Hero)", "Book a Visit (Header)", "Pricing Enquiry", "Admin Direct"
  status: LeadStatus;
  priority: LeadPriority;
  message?: string;
  createdAt: string;
  updatedAt: string;
  notes: LeadNote[];
}

const LEADS_FILE_PATH = path.join(process.cwd(), "src", "data", "crm_leads.json");

// Fresh system — starts empty with no seeded demo leads
const INITIAL_SEED_LEADS: Lead[] = [];

// In-memory cache fallback for development server
let inMemoryLeads: Lead[] | null = null;

export function getLeads(): Lead[] {
  try {
    if (fs.existsSync(LEADS_FILE_PATH)) {
      const data = fs.readFileSync(LEADS_FILE_PATH, "utf-8");
      inMemoryLeads = JSON.parse(data);
      return inMemoryLeads || [];
    }
  } catch (err) {
    console.error("Error reading leads file, using memory/seed fallback:", err);
  }

  if (!inMemoryLeads) {
    inMemoryLeads = [...INITIAL_SEED_LEADS];
    saveLeads(inMemoryLeads);
  }
  return inMemoryLeads;
}

export function saveLeads(leads: Lead[]): boolean {
  try {
    inMemoryLeads = leads;
    const dir = path.dirname(LEADS_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LEADS_FILE_PATH, JSON.stringify(leads, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error saving leads to file:", err);
    return false;
  }
}

export function addLead(
  newLeadData: Omit<Lead, "id" | "createdAt" | "updatedAt" | "notes"> & {
    id?: string;
    createdAt?: string;
    updatedAt?: string;
    notes?: LeadNote[];
  }
): Lead {
  const leads = getLeads();
  const counter = leads.length + 1;
  const now = new Date().toISOString();
  const uniqueSuffix = `${Date.now().toString(36).slice(-4)}${Math.random().toString(36).slice(2, 4)}`.toUpperCase();
  const newLead: Lead = {
    ...newLeadData,
    id: newLeadData.id || `MT-2026-${String(counter).padStart(3, "0")}-${uniqueSuffix}`,
    createdAt: newLeadData.createdAt || now,
    updatedAt: newLeadData.updatedAt || now,
    notes: newLeadData.notes || []
  };

  leads.unshift(newLead);
  saveLeads(leads);
  return newLead;
}

export function upsertLead(lead: Lead): Lead {
  const leads = getLeads();
  const index = leads.findIndex((l) => l.id === lead.id);
  if (index === -1) {
    leads.unshift(lead);
  } else {
    leads[index] = lead;
  }
  saveLeads(leads);
  return lead;
}

export function updateLead(id: string, updates: Partial<Omit<Lead, "id" | "createdAt">>): Lead | null {
  const leads = getLeads();
  const index = leads.findIndex((l) => l.id === id);
  if (index === -1) return null;

  leads[index] = {
    ...leads[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };

  saveLeads(leads);
  return leads[index];
}

export function addLeadNote(leadId: string, author: string, text: string): Lead | null {
  const leads = getLeads();
  const lead = leads.find((l) => l.id === leadId);
  if (!lead) return null;

  const note: LeadNote = {
    id: `note-${Date.now()}`,
    author,
    text,
    createdAt: new Date().toISOString()
  };

  lead.notes.push(note);
  lead.updatedAt = new Date().toISOString();
  saveLeads(leads);
  return lead;
}

export function deleteLead(id: string): boolean {
  const leads = getLeads();
  const filtered = leads.filter((l) => l.id !== id);
  if (filtered.length === leads.length) return false;
  saveLeads(filtered);
  return true;
}

export function getCRMStats() {
  const leads = getLeads();
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === "new").length;
  const tourRequests = leads.filter((l) => l.visitRequested || l.source.toLowerCase().includes("tour") || l.source.toLowerCase().includes("visit")).length;
  const toursScheduled = leads.filter((l) => l.status === "tour_scheduled").length;
  const visited = leads.filter((l) => l.status === "visited").length;
  const won = leads.filter((l) => l.status === "won").length;
  const conversionRate = totalLeads > 0 ? Math.round((won / totalLeads) * 100) : 0;

  return {
    totalLeads,
    newLeads,
    tourRequests,
    toursScheduled,
    visited,
    won,
    conversionRate,
    activeOffices: "Bureaux sur devis · Open Space 30 postes",
    clientRating: "—",
    retentionRate: totalLeads > 0 ? "98%" : "0%"
  };
}
