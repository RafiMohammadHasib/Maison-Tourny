"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, CheckCircle, Building2, Users, Wallet, Phone, Calendar, ExternalLink } from "lucide-react";
import confetti from "canvas-confetti";
import { Language, CONTENT } from "@/data/content";
import { getTydeckUrl } from "@/data/tydeck";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  initialSpaceId?: string | null;
  source?: string;
}

type TourTarget = "private-office" | "open-space" | "meeting-room" | "entire-building";

const MODAL_STRINGS = {
  fr: {
    closeAria: "Fermer la boîte de dialogue",
    tourInterestLabel: "Je souhaite visiter :",
    options: {
      "private-office": {
        title: "Les Bureaux Privatifs",
        sub: "Tarif sur demande selon vos besoins"
      },
      "open-space": {
        title: "L'Open Space (30+ postes)",
        sub: "250€ HT/mois · Pass 10€ / 20€ / 180€"
      },
      "meeting-room": {
        title: "Les Salles de Réunion (4 salles)",
        sub: "Dès 35€ HT/h · 120€–380€ HT"
      },
      "entire-building": {
        title: "Tout l'immeuble",
        sub: "15 bureaux, open spaces, 3 cuisines & sport"
      }
    },
    budgetLabel: "Mon budget",
    budgetPlaceholder: "Ex : 1 500 € / mois ou Sur devis",
    budgetPresets: ["< 1 000 € / mois", "1 000 € – 2 500 € / mois", "2 500 € – 5 000 € / mois", "> 5 000 € / mois"],
    teamSizeLabel: "Taille de mon équipe",
    teamSizePlaceholder: "Nombre de personnes (ex : 6)",
    phoneLabel: "Numéro de téléphone",
    phonePlaceholder: "06 12 34 56 78",
    namePlaceholder: "Jean Dupont",
    companyPlaceholder: "Entreprise / Projet (optionnel)",
    emailPlaceholder: "contact@exemple.fr",
    desiredDateLabel: "Date de visite souhaitée (optionnel)",
    messagePlaceholder: "Précisez vos besoins (nombre de postes, préférences d'étage, disponibilités pour la visite)...",
    tydeckNoticeOpen: "Les pass journée & demi-journée se réservent sur Tydeck ; pour un poste à l'année ou une visite, utilisez ce formulaire.",
    tydeckNoticeMeeting: "Les réservations de salles de réunion se font en ligne sur Tydeck (ou demandez une visite ci-dessous).",
    tydeckBtn: "Réserver journée sur Tydeck",
    errorDefault: "Une erreur est survenue lors de l'envoi.",
    errorServer: "Impossible de joindre le serveur. Veuillez réessayer."
  },
  en: {
    closeAria: "Close dialog",
    tourInterestLabel: "I want to tour:",
    options: {
      "private-office": {
        title: "The Private Offices",
        sub: "Pricing provided on request"
      },
      "open-space": {
        title: "The Open-Plan Office",
        sub: "30+ desks · €250/mo or €10/€20/€180 pass"
      },
      "meeting-room": {
        title: "The Meeting Rooms (4 suites)",
        sub: "From €35/hr · €120–€380 excl. VAT"
      },
      "entire-building": {
        title: "The Entire Building",
        sub: "15 offices, open spaces, 3 kitchens & gym"
      }
    },
    budgetLabel: "My budget",
    budgetPlaceholder: "e.g. €1,500 / month or On request",
    budgetPresets: ["< €1,000 / mo", "€1,000 – €2,500 / mo", "€2,500 – €5,000 / mo", "> €5,000 / mo"],
    teamSizeLabel: "My team size",
    teamSizePlaceholder: "Number of people (e.g. 6)",
    phoneLabel: "Phone number",
    phonePlaceholder: "+33 6 12 34 56 78",
    namePlaceholder: "John Doe",
    companyPlaceholder: "Company / Organization (optional)",
    emailPlaceholder: "contact@example.com",
    desiredDateLabel: "Preferred tour date (optional)",
    messagePlaceholder: "Share any requirements (team layout, move-in timing, preferred viewing hours)...",
    tydeckNoticeOpen: "Day & half-day passes are booked via Tydeck; for year-round desks or a visit, submit this form.",
    tydeckNoticeMeeting: "Meeting room reservations are managed directly via Tydeck (or request a tour below).",
    tydeckBtn: "Book Day Pass on Tydeck",
    errorDefault: "An error occurred while submitting your request.",
    errorServer: "Could not connect to the server. Please try again."
  },
  es: {
    closeAria: "Cerrar diálogo",
    tourInterestLabel: "Quiero visitar:",
    options: {
      "private-office": {
        title: "Las Oficinas Privadas",
        sub: "Precio personalizado bajo consulta"
      },
      "open-space": {
        title: "El Open Space (30+ puestos)",
        sub: "250€/mes · Pase 10€ / 20€ / 180€"
      },
      "meeting-room": {
        title: "Las Salas de Reuniones (4 salas)",
        sub: "Desde 35€/h · 120€–380€"
      },
      "entire-building": {
        title: "Todo el Edificio",
        sub: "15 oficinas, open spaces, 3 cocinas y gimnasio"
      }
    },
    budgetLabel: "Mi presupuesto",
    budgetPlaceholder: "Ej: 1.500 € / mes o A consultar",
    budgetPresets: ["< 1.000 € / mes", "1.000 € – 2.500 € / mes", "2.500 € – 5.000 € / mes", "> 5.000 € / mes"],
    teamSizeLabel: "Tamaño de mi equipo",
    teamSizePlaceholder: "Número de personas (ej: 6)",
    phoneLabel: "Número de teléfono",
    phonePlaceholder: "+33 6 12 34 56 78",
    namePlaceholder: "Carlos Gómez",
    companyPlaceholder: "Empresa / Proyecto (opcional)",
    emailPlaceholder: "contacto@ejemplo.es",
    desiredDateLabel: "Fecha de visita deseada (opcional)",
    messagePlaceholder: "Indique sus necesidades o disponibilidad horaria para la visita...",
    tydeckNoticeOpen: "Los pases de día y media jornada se reservan en Tydeck; para puestos anuales o visitas, use este formulario.",
    tydeckNoticeMeeting: "Las reservas de salas de reuniones se gestionan directamente en Tydeck.",
    tydeckBtn: "Reservar día en Tydeck",
    errorDefault: "Se produjo un error al enviar el formulario.",
    errorServer: "No se pudo conectar con el servidor. Inténtelo de nuevo."
  }
};

export default function EnquiryModal({
  isOpen,
  onClose,
  language = "fr",
  initialSpaceId,
  source = "Website Tour Enquiry"
}: EnquiryModalProps) {
  const t = CONTENT[language].enquiryModal;
  const m = MODAL_STRINGS[language];

  const [tourTarget, setTourTarget] = useState<TourTarget>("private-office");
  const [budget, setBudget] = useState("");
  const [teamSize, setTeamSize] = useState<string>("4");
  const [preferredDate, setPreferredDate] = useState("");

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!initialSpaceId) return;
    if (initialSpaceId.includes("entire") || initialSpaceId.includes("building") || initialSpaceId.includes("shared")) {
      setTourTarget("entire-building");
    } else if (initialSpaceId.includes("meeting")) {
      setTourTarget("meeting-room");
    } else if (initialSpaceId.includes("open-space")) {
      setTourTarget("open-space");
    } else {
      setTourTarget("private-office");
    }
  }, [initialSpaceId]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setSubmitted(false);
      setError(null);
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const tydeckHref =
    tourTarget === "open-space" || tourTarget === "meeting-room"
      ? getTydeckUrl(tourTarget)
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);

    const trimmedTeam = teamSize.trim();
    const parsedTeamNum = parseInt(trimmedTeam, 10);
    const hasSpecificSpaceId = Boolean(
      initialSpaceId &&
        !["office", "private-office", "open-space", "meeting-room", "entire-building", "shared", "shared-spaces"].includes(
          initialSpaceId
        )
    );
    const extractedSpaceName =
      hasSpecificSpaceId && source?.startsWith("Spaces:")
        ? source.replace(/^Spaces:\s*/i, "").trim()
        : undefined;
    const payload = {
      type: tourTarget,
      name,
      email,
      phone,
      company,
      budget: budget.trim(),
      teamSize: trimmedTeam || undefined,
      workstationCount: !isNaN(parsedTeamNum) && parsedTeamNum > 0 ? parsedTeamNum : undefined,
      officeSize:
        extractedSpaceName
          ? `${extractedSpaceName}${hasSpecificSpaceId ? ` (${initialSpaceId})` : ""}`
          : tourTarget === "private-office"
            ? language === "fr"
              ? "Bureaux privatifs (Sur devis)"
              : "Private Offices (On request)"
            : tourTarget === "entire-building"
              ? language === "fr"
                ? "Visite complète de l'immeuble"
                : "Entire Building Tour"
              : undefined,
      date: preferredDate || undefined,
      visitRequested: true,
      message,
      language,
      source: source || `Tour Request (${m.options[tourTarget].title})`
    };

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setSubmitted(true);
        setBudget("");
        setTeamSize("4");
        setPreferredDate("");
        setName("");
        setCompany("");
        setEmail("");
        setPhone("");
        setMessage("");
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#a5aed7", "#58639c", "#181b2e", "#fcf8ed"]
        });
      } else {
        setError(json.message || m.errorDefault);
      }
    } catch {
      setError(m.errorServer);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-calve-charcoal/75 backdrop-blur-md flex min-h-full items-start sm:items-center justify-center p-3 sm:p-6 py-6 sm:py-10 animate-in fade-in duration-200"
      data-lenis-prevent="true"
      onClick={onClose}
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-calve-border p-5 sm:p-8 my-auto overflow-y-auto max-h-[calc(100dvh-2.5rem)] sm:max-h-[90vh] overscroll-contain"
        data-lenis-prevent="true"
        onClick={(e) => e.stopPropagation()}
        style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-y" }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-calve-stone/60 text-calve-muted hover:text-calve-charcoal transition-colors cursor-pointer"
          aria-label={m.closeAria}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
              <CheckCircle className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-calve-charcoal">
              {t.successTitle}
            </h3>
            <p className="text-sm text-calve-muted max-w-md mx-auto leading-relaxed">
              {t.successMessage}
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-3 rounded-full bg-calve-slate text-white font-medium text-sm hover:bg-calve-slate-dark transition-colors cursor-pointer"
              >
                {t.close}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="relative w-6 h-6 rounded-md overflow-hidden shadow-2xs border border-calve-slate/15 shrink-0">
                  <Image
                    src="/images/brand/maison-tourny-logo.png"
                    alt="Maison Tourny"
                    fill
                    sizes="24px"
                    className="object-cover"
                  />
                </div>
                <div className="text-xs font-bold tracking-[0.2em] uppercase text-calve-slate">
                  Maison Tourny · Bordeaux
                </div>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-calve-charcoal">
                {t.title}
              </h2>
              <p className="text-xs sm:text-sm text-calve-muted mt-1">
                {t.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 1. What do you want to tour? */}
              <div className="space-y-2 p-4 rounded-2xl bg-calve-cream/70 border border-calve-border/70">
                <label className="block text-xs font-bold uppercase tracking-wider text-calve-charcoal">
                  {m.tourInterestLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(["private-office", "open-space", "meeting-room", "entire-building"] as TourTarget[]).map(
                    (key) => {
                      const opt = m.options[key];
                      const active = tourTarget === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTourTarget(key)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${active
                            ? "border-calve-slate bg-white ring-2 ring-calve-slate/25 shadow-2xs"
                            : "border-calve-border bg-white/80 hover:border-calve-slate/50"
                            }`}
                        >
                          <div className="font-bold text-xs sm:text-sm text-calve-charcoal flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-calve-slate shrink-0" />
                            <span>{opt.title}</span>
                          </div>
                          <div className="text-[11px] text-calve-muted mt-0.5">{opt.sub}</div>
                        </button>
                      );
                    }
                  )}
                </div>

                {/* Tydeck helper banner for open space / meeting room */}
                {(tourTarget === "open-space" || tourTarget === "meeting-room") && (
                  <div className="mt-2 p-2.5 rounded-xl bg-white border border-calve-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-calve-muted">
                    <span>
                      {tourTarget === "open-space" ? m.tydeckNoticeOpen : m.tydeckNoticeMeeting}
                    </span>
                    {tydeckHref && (
                      <a
                        href={tydeckHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-calve-slate hover:underline shrink-0"
                      >
                        <span>{m.tydeckBtn}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* 2. Budget & Team Size */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-calve-charcoal mb-1 flex items-center gap-1.5">
                    <Wallet className="w-3.5 h-3.5 text-calve-slate" />
                    <span>{m.budgetLabel}</span>
                  </label>
                  <input
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder={m.budgetPlaceholder}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-calve-border text-sm focus:outline-hidden focus:border-calve-slate"
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {m.budgetPresets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setBudget(preset)}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-medium border transition-colors cursor-pointer ${budget === preset
                          ? "bg-calve-slate text-white border-calve-slate"
                          : "bg-calve-stone/50 text-calve-muted border-calve-border hover:text-calve-charcoal"
                          }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-calve-charcoal mb-1 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-calve-slate" />
                    <span>{m.teamSizeLabel} *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    placeholder={m.teamSizePlaceholder}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-calve-border text-sm focus:outline-hidden focus:border-calve-slate"
                  />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {["1", "2-4", "5-8", "10+", "20+"].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setTeamSize(size)}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-medium border transition-colors cursor-pointer ${teamSize === size
                          ? "bg-calve-slate text-white border-calve-slate"
                          : "bg-calve-stone/50 text-calve-muted border-calve-border hover:text-calve-charcoal"
                          }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Phone Number & Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-calve-charcoal mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-calve-slate" />
                    <span>{m.phoneLabel} *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder={m.phonePlaceholder}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-calve-border text-sm focus:outline-hidden focus:border-calve-slate"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-calve-charcoal mb-1">
                    {t.fieldEmail} *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder={m.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-calve-border text-sm focus:outline-hidden focus:border-calve-slate"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-calve-charcoal mb-1">
                    {t.fieldName} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={m.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-calve-border text-sm focus:outline-hidden focus:border-calve-slate"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-calve-charcoal mb-1">
                    {t.fieldCompany}
                  </label>
                  <input
                    type="text"
                    placeholder={m.companyPlaceholder}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-calve-border text-sm focus:outline-hidden focus:border-calve-slate"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-calve-charcoal mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-calve-slate" />
                    <span>{m.desiredDateLabel}</span>
                  </label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-calve-border text-sm focus:outline-hidden focus:border-calve-slate"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-calve-charcoal mb-1">
                  {t.fieldMessage}
                </label>
                <textarea
                  rows={2}
                  placeholder={m.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-calve-border text-sm focus:outline-hidden focus:border-calve-slate"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                  {error}
                </div>
              )}

              <div className="pt-2 pb-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-calve-slate hover:bg-calve-slate-dark text-white font-semibold text-sm transition-colors shadow-sm disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  {loading ? <span>{t.submitting}</span> : <span>{t.submitOffice}</span>}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
