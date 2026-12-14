import { NextResponse } from "next/server";
import {
  getLeads,
  saveLeads,
  addLead,
  upsertLead,
  updateLead,
  addLeadNote,
  deleteLead,
  getCRMStats,
  Lead
} from "@/lib/leads";
import {
  isOvhBridgeConfigured,
  fetchOvhLeads,
  addOvhLead,
  updateOvhLead,
  deleteOvhLead,
  fetchOvhTenants,
  deleteOvhTenant
} from "@/lib/ovhBridge";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0"
};

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = (searchParams.get("q") || "").toLowerCase().trim();
    const status = searchParams.get("status") || "all";
    const type = searchParams.get("type") || "all";
    const source = searchParams.get("source") || "all";

    // 1. Try fetching from OVH MySQL Database Bridge
    if (isOvhBridgeConfigured()) {
      try {
        const ovhResult = await fetchOvhLeads({
          q: search,
          status,
          type,
          source
        });

        if (ovhResult.success && Array.isArray(ovhResult.leads)) {
          // Keep local cache synchronized when fetching unfiltered full Opportunity Board
          if (!search && status === "all" && type === "all" && source === "all") {
            saveLeads(ovhResult.leads);
          }

          return NextResponse.json(
            {
              success: true,
              source: "ovh_mysql",
              leads: ovhResult.leads,
              stats: ovhResult.stats || getCRMStats(),
              timestamp: new Date().toISOString()
            },
            { headers: NO_CACHE_HEADERS }
          );
        }
      } catch (ovhErr) {
        console.warn("OVH Bridge temporarily unreachable, falling back to local storage:", ovhErr);
      }
    }

    // 2. Fallback to local storage (crm_leads.json)
    let leads = getLeads();

    if (search) {
      leads = leads.filter(
        (l) =>
          l.name.toLowerCase().includes(search) ||
          l.email.toLowerCase().includes(search) ||
          l.phone.toLowerCase().includes(search) ||
          (l.company && l.company.toLowerCase().includes(search)) ||
          (l.message && l.message.toLowerCase().includes(search)) ||
          l.id.toLowerCase().includes(search)
      );
    }

    if (status && status !== "all") {
      leads = leads.filter((l) => l.status === status);
    }

    if (type && type !== "all") {
      leads = leads.filter((l) => l.type === type);
    }

    if (source && source !== "all") {
      leads = leads.filter((l) => l.source.toLowerCase().includes(source.toLowerCase()));
    }

    const stats = getCRMStats();

    return NextResponse.json(
      {
        success: true,
        source: "local_storage",
        leads,
        stats,
        timestamp: new Date().toISOString()
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error fetching leads:", err);
    return NextResponse.json(
      { success: false, message: "Erreur récupération leads" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.name || !body.email || !body.phone) {
      return NextResponse.json(
        { success: false, message: "Le nom, email et téléphone sont obligatoires." },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    // 1. Save to local storage
    const localLead = addLead({
      name: body.name,
      email: body.email,
      phone: body.phone,
      company: body.company || "",
      type: body.type || "private-office",
      officeSize: body.officeSize || "Suite sur mesure",
      budget: body.budget,
      teamSize: body.teamSize,
      workstationCount: body.workstationCount ? Number(body.workstationCount) : undefined,
      openSpacePlan: body.openSpacePlan,
      date: body.date || new Date().toISOString().split("T")[0],
      timeSlot: body.timeSlot || "morning",
      attendees: body.attendees ? Number(body.attendees) : undefined,
      meetingPurpose: body.meetingPurpose,
      visitRequested: body.visitRequested ?? true,
      source: body.source || "Admin Direct / Manual",
      status: body.status || "new",
      priority: body.priority || "high",
      message: body.message || "",
      notes: body.initialNote
        ? [
            {
              id: `note-${Date.now()}`,
              author: "Administrateur",
              text: body.initialNote,
              createdAt: new Date().toISOString()
            }
          ]
        : []
    });

    // 2. Synchronize with OVH MySQL Database
    let ovhSuccess = false;
    let finalLead = localLead;
    let stats = getCRMStats();

    if (isOvhBridgeConfigured()) {
      try {
        const ovhRes = await addOvhLead({
          ...localLead,
          initialNote: body.initialNote
        });
        if (ovhRes.success && ovhRes.lead) {
          ovhSuccess = true;
          finalLead = upsertLead(ovhRes.lead);
          if (ovhRes.stats) stats = ovhRes.stats;
        } else if (!ovhRes.unreachable) {
          return NextResponse.json(
            { success: false, message: ovhRes.error || "Erreur base de données OVH lors de la création." },
            { status: 502, headers: NO_CACHE_HEADERS }
          );
        }
      } catch (e) {
        console.warn("Could not sync new lead to OVH MySQL:", e);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Lead créé avec succès.",
        lead: finalLead,
        syncedWithOvh: ovhSuccess,
        stats
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error adding lead:", err);
    return NextResponse.json(
      { success: false, message: "Erreur création lead" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status, priority, newNote, officeSize, budget, teamSize, company, message } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID manquant." },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const fieldUpdates: Partial<Omit<Lead, "id" | "createdAt">> = {};
    if (status) fieldUpdates.status = status;
    if (priority) fieldUpdates.priority = priority;
    if (officeSize !== undefined) fieldUpdates.officeSize = officeSize;
    if (budget !== undefined) fieldUpdates.budget = budget;
    if (teamSize !== undefined) fieldUpdates.teamSize = teamSize;
    if (company !== undefined) fieldUpdates.company = company;
    if (message !== undefined) fieldUpdates.message = message;

    const applyLocalUpdate = (): Lead | null => {
      let localUpdated: Lead | null = null;
      if (newNote && newNote.text) {
        localUpdated = addLeadNote(id, newNote.author || "Administrateur", newNote.text);
      }
      if (Object.keys(fieldUpdates).length > 0) {
        localUpdated = updateLead(id, fieldUpdates);
      }
      return localUpdated;
    };

    // 1. Update OVH MySQL Database first when configured (authoritative DB)
    if (isOvhBridgeConfigured()) {
      const ovhRes = await updateOvhLead(id, {
        status,
        priority,
        newNote,
        officeSize,
        budget,
        teamSize,
        company,
        message
      });

      if (ovhRes.success && ovhRes.lead) {
        const mirrored = upsertLead(ovhRes.lead);
        return NextResponse.json(
          {
            success: true,
            message: "Lead mis à jour avec succès.",
            lead: mirrored,
            syncedWithOvh: true,
            stats: ovhRes.stats || getCRMStats()
          },
          { headers: NO_CACHE_HEADERS }
        );
      }

      // Lead exists only in local JSON so far -> update locally and push full record to OVH MySQL
      if (ovhRes.notFound) {
        const localUpdated = applyLocalUpdate();
        if (!localUpdated) {
          return NextResponse.json(
            { success: false, message: "Lead introuvable." },
            { status: 404, headers: NO_CACHE_HEADERS }
          );
        }
        const pushRes = await addOvhLead(localUpdated);
        return NextResponse.json(
          {
            success: true,
            message: "Lead mis à jour avec succès.",
            lead: pushRes.lead ? upsertLead(pushRes.lead) : localUpdated,
            syncedWithOvh: Boolean(pushRes.success),
            stats: pushRes.stats || getCRMStats()
          },
          { headers: NO_CACHE_HEADERS }
        );
      }

      // If bridge returned an explicit DB error (not an unreachable/404 HTML), surface it so UI reverts
      if (!ovhRes.unreachable) {
        return NextResponse.json(
          { success: false, message: ovhRes.error || "Échec de la mise à jour dans la base de données OVH." },
          { status: 502, headers: NO_CACHE_HEADERS }
        );
      }
    }

    // 2. Local fallback (when OVH bridge is not configured or temporarily unreachable)
    const updatedLead = applyLocalUpdate();
    if (!updatedLead) {
      return NextResponse.json(
        { success: false, message: "Lead introuvable." },
        { status: 404, headers: NO_CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Lead mis à jour avec succès.",
        lead: updatedLead,
        syncedWithOvh: false,
        stats: getCRMStats()
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error updating lead:", err);
    return NextResponse.json(
      { success: false, message: "Erreur mise à jour" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID manquant" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const localDeleted = deleteLead(id);

    let ovhSuccess = false;
    let ovhStats: any = null;
    if (isOvhBridgeConfigured()) {
      const ovhRes = await deleteOvhLead(id);
      if (ovhRes.success) {
        ovhSuccess = true;
        ovhStats = ovhRes.stats;
        // Also cascade-delete any auto-generated OVH tenant linked to this lead
        try {
          const ovhTenants = await fetchOvhTenants();
          if (ovhTenants.success && Array.isArray(ovhTenants.tenants)) {
            const linked = ovhTenants.tenants.filter((t) => t.leadId === id);
            for (const t of linked) {
              await deleteOvhTenant(t.id);
            }
          }
        } catch {
          // Non-fatal tenant cleanup failure
        }
      } else if (!ovhRes.unreachable) {
        return NextResponse.json(
          { success: false, message: ovhRes.error || "Erreur suppression OVH" },
          { status: 502, headers: NO_CACHE_HEADERS }
        );
      }
    }

    if (!localDeleted && !ovhSuccess) {
      return NextResponse.json(
        { success: false, message: "Lead introuvable" },
        { status: 404, headers: NO_CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Lead supprimé",
        syncedWithOvh: ovhSuccess,
        stats: ovhStats || getCRMStats()
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Error deleting lead:", err);
    return NextResponse.json(
      { success: false, message: "Erreur suppression" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
