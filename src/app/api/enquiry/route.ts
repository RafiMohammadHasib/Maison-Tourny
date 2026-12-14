import { NextResponse } from "next/server";
import { z } from "zod";
import { addLead, upsertLead } from "@/lib/leads";
import { isOvhBridgeConfigured, addOvhLead } from "@/lib/ovhBridge";

const enquirySchema = z.object({
  type: z.enum(["private-office", "open-space", "meeting-room", "entire-building"]),
  name: z.string().min(2, "Le nom doit comporter au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  phone: z.string().min(6, "Numéro de téléphone requis"),
  company: z.string().optional().default(""),
  message: z.string().optional().default(""),
  // Tour & Space-specific fields
  budget: z.string().optional(),
  teamSize: z.union([z.number().int().min(1).max(500), z.string()]).optional(),
  officeSize: z.string().optional(),
  workstationCount: z.number().int().min(1).max(500).optional(),
  openSpacePlan: z.enum(["fixe", "flexible"]).optional(),
  timeSlot: z.enum(["morning", "afternoon", "full-day"]).optional(),
  date: z.string().optional(),
  duration: z.string().optional(),
  attendees: z.number().int().min(1).max(500).optional(),
  meetingPurpose: z.string().optional(),
  visitRequested: z.boolean().optional().default(true),
  source: z.string().optional(),
  language: z.enum(["fr", "en", "es"]).default("fr")
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const result = enquirySchema.safeParse(json);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors).flat()[0];
      return NextResponse.json(
        {
          success: false,
          message: firstError || "Veuillez vérifier les champs obligatoires du formulaire.",
          errors: fieldErrors
        },
        { status: 400 }
      );
    }

    const data = result.data;

    // Determine intuitive source label
    let sourceLabel = data.source;
    if (!sourceLabel) {
      if (data.visitRequested) {
        sourceLabel = data.type === "private-office" ? "Book a Private Tour (Hero/Site)" : "Book a Visit (Site)";
      } else {
        sourceLabel = "Website Space Enquiry";
      }
    }

    // Preserve budget & team size in both structured fields and readable message summary
    const teamDisplay = data.teamSize ?? data.workstationCount;
    const summaryParts: string[] = [];
    if (data.budget && data.budget.trim()) summaryParts.push(`Budget: ${data.budget.trim()}`);
    if (teamDisplay) summaryParts.push(`Équipe: ${teamDisplay} pers.`);
    const enrichedMessage =
      summaryParts.length > 0 && !(data.message || "").includes("Budget:")
        ? `[${summaryParts.join(" · ")}]${data.message ? `\n${data.message}` : ""}`
        : data.message || "";

    // 1. Persist directly to local database file
    const savedLead = addLead({
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || "",
      type: data.type,
      budget: data.budget?.trim() || undefined,
      teamSize: teamDisplay,
      officeSize: data.officeSize,
      workstationCount:
        typeof data.workstationCount === "number"
          ? data.workstationCount
          : typeof data.teamSize === "number"
          ? data.teamSize
          : undefined,
      openSpacePlan: data.openSpacePlan,
      date: data.date,
      timeSlot: data.timeSlot,
      attendees: data.attendees,
      meetingPurpose: data.meetingPurpose,
      visitRequested: data.visitRequested ?? true,
      source: sourceLabel,
      status: "new",
      priority: data.type === "private-office" || data.type === "entire-building" ? "urgent" : "high",
      message: enrichedMessage
    });

    // 2. Synchronize to OVH MySQL Database Bridge
    let ovhSynced = false;
    let finalLead = savedLead;
    if (isOvhBridgeConfigured()) {
      try {
        const ovhRes = await addOvhLead(savedLead);
        if (ovhRes.success) {
          ovhSynced = true;
          if (ovhRes.lead) {
            finalLead = upsertLead(ovhRes.lead);
          }
          console.log(`✅ [OVH DATABASE] Lead synced to uwenyoitourny.mysql.db: ${finalLead.id}`);
        } else if (!ovhRes.unreachable) {
          return NextResponse.json(
            {
              success: false,
              message: ovhRes.error || "Erreur lors de l'enregistrement dans la base de données OVH."
            },
            { status: 502 }
          );
        }
      } catch (ovhErr) {
        console.warn("⚠️ [OVH DATABASE] Could not sync lead to OVH bridge:", ovhErr);
      }
    }

    console.log("=========================================");
    console.log(`🔔 [MAISON TOURNY CRM] NOUVEAU LEAD ENREGISTRÉ: ${finalLead.id}`);
    console.log(`Source: ${finalLead.source}`);
    console.log(`Contact: ${finalLead.name} (${finalLead.email} | ${finalLead.phone})`);
    console.log(`Entreprise: ${finalLead.company || "Non renseignée"}`);
    console.log(`Espace: ${finalLead.type} ${finalLead.officeSize || ""}`);
    console.log(`OVH MySQL Sync: ${ovhSynced ? "SUCCESS" : "LOCAL BACKUP ONLY"}`);
    console.log("=========================================");

    return NextResponse.json({
      success: true,
      message: "Demande enregistrée avec succès. L'équipe Maison Tourny prendra contact très prochainement.",
      lead: finalLead,
      leadId: finalLead.id,
      ovhSynced,
      receivedAt: finalLead.createdAt
    });
  } catch (error) {
    console.error("Erreur traitement demande Maison Tourny:", error);
    return NextResponse.json(
      { success: false, message: "Une erreur interne est survenue." },
      { status: 500 }
    );
  }
}
