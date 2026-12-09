"use client";

import React from "react";
import { Check, ArrowRight, ExternalLink, Calendar } from "lucide-react";
import { Language, CONTENT } from "@/data/content";
import { getTydeckUrl, TYDECK_URLS } from "@/data/tydeck";

interface PricingSectionProps {
  language: Language;
  onOpenEnquiry: (spaceId?: string, source?: string) => void;
}

export default function PricingSection({ language, onOpenEnquiry }: PricingSectionProps) {
  const t = CONTENT[language].pricingSection;
  const openSpaceTydeck = getTydeckUrl("open-space");
  const meetingTydeck = getTydeckUrl("meeting-room");

  const plans = [
    {
      id: "open-space-flexible",
      enquiryId: "open-space",
      tydeckUrl: openSpaceTydeck,
      name:
        language === "fr"
          ? "Open Space — Pass Flexible"
          : language === "en"
          ? "Open Space — Flexible Pass"
          : "Open Space — Pase Flexible",
      tagline:
        language === "fr"
          ? "Demi-journée, journée ou pack 10 journées (30+ postes)"
          : language === "en"
          ? "Half-day, full-day, or 10-day drop-in access"
          : "Media jornada, día completo o bono 10 días",
      price: language === "fr" || language === "es" ? "10€ / 20€" : "€10 / €20",
      tax: language === "fr" ? "HT" : language === "es" ? "+ IVA" : "excl. VAT",
      period:
        language === "fr"
          ? "½ journée (10€) / journée (20€) / 10 journées (180€ HT)"
          : language === "en"
          ? "half-day (€10) / full day (€20) / 10 days (€180)"
          : "½ día (10€) / día (20€) / 10 días (180€)",
      popular: false,
      onRequest: false,
      features:
        language === "fr"
          ? [
              "10€ HT la demi-journée · 20€ HT la journée",
              "180€ HT le pack de 10 journées",
              "Accès aux 2 open spaces lumineux (30+ postes)",
              "3 cuisines équipées & bars à café inclus",
              "Espaces détente chill-out accessibles",
              "Salle de sport privée sur place incluse"
            ]
          : [
              "€10 excl. VAT half-day · €20 excl. VAT full day",
              "€180 excl. VAT for 10 flexible days",
              "Seats across 2 bright open spaces (30+ desks)",
              "3 equipped kitchens & coffee bars included",
              "Sunlit chill-out lounges included",
              "Complimentary access to private on-site gym"
            ]
    },
    {
      id: "open-space-monthly",
      enquiryId: "open-space",
      tydeckUrl: null,
      directFormOnly: true,
      name:
        language === "fr"
          ? "Open Space — Mensuel"
          : language === "en"
          ? "Open Space — Monthly Desk"
          : "Open Space — Mensual",
      tagline:
        language === "fr"
          ? "2 open spaces · 30+ postes permanents"
          : language === "en"
          ? "2 open spaces · 30+ dedicated desks"
          : "2 open spaces · 30+ puestos",
      price: language === "fr" || language === "es" ? "250€" : "€250",
      tax: language === "fr" ? "HT" : language === "es" ? "+ IVA" : "excl. VAT",
      period:
        language === "fr"
          ? "par mois (demande directe sur le site)"
          : language === "en"
          ? "per month (direct website request)"
          : "al mes (solicitud directa web)",
      popular: true,
      onRequest: false,
      features:
        language === "fr"
          ? [
              "250€ HT par mois pour votre poste attitré",
              "2 open spaces totalisant 30+ postes ergonomiques",
              "Accès sécurisé 24h/24 et 7j/7",
              "3 cuisines équipées, salons chill & salle de sport",
              "Éclairage individuel & caisson de rangement",
              "Demande directe et visite via notre formulaire"
            ]
          : [
              "€250 excl. VAT per month for your dedicated desk",
              "2 open spaces totaling 30+ ergonomic desks",
              "24/7 secure member access",
              "3 kitchens, chill-out lounges & gym included",
              "Personal desk lighting & lockable storage",
              "Direct request & tour via our website form"
            ]
    },
    {
      id: "meeting-rooms",
      enquiryId: "meeting-room",
      tydeckUrl: meetingTydeck,
      roomLinks: [
        { label: language === "fr" ? "Le Lauréat (6p)" : "Le Lauréat (6p)", href: TYDECK_URLS.meetingRoom1 },
        { label: language === "fr" ? "Conquête (6p)" : "Conquête (6p)", href: TYDECK_URLS.meetingRoom2 },
        { label: language === "fr" ? "Colère (10p)" : "Colère (10p)", href: TYDECK_URLS.meetingRoom3 },
        { label: language === "fr" ? "Diamants (10p)" : "Diamants (10p)", href: TYDECK_URLS.meetingRoom4 },
      ],
      name:
        language === "fr"
          ? "Salles de Réunion (4 salles)"
          : language === "en"
          ? "Meeting Rooms (4 suites)"
          : "Salas de Reuniones (4 salas)",
      tagline:
        language === "fr"
          ? "À l'heure (dès 35€ HT/h), ½ journée ou journée"
          : language === "en"
          ? "Hourly (from €35/hr), half-day or full day"
          : "Por horas (desde 35€/h), ½ día o día completo",
      price: language === "fr" ? "Dès 35€ /h" : language === "es" ? "Desde 35€ /h" : "From €35 /hr",
      tax: language === "fr" ? "HT" : language === "es" ? "+ IVA" : "excl. VAT",
      period:
        language === "fr"
          ? "½j 120€–220€ HT · Journée 200€–380€ HT"
          : language === "en"
          ? "½-day €120–€220 · Full day €200–€380 excl. VAT"
          : "½ día 120€–220€ · Día 200€–380€",
      popular: false,
      onRequest: false,
      features:
        language === "fr"
          ? [
              "Le Lauréat (6p) : 120€ / 200€ HT · ou 45€ HT par heure",
              "Conquête (6p) : 120€ / 200€ HT · ou 35€ HT par heure",
              "Colère (10p) : 150€ / 220€ HT · ou 50€ HT par heure",
              "Diamants (10p) : 220€ HT ½j / 380€ HT journée · ou 70€ HT/h",
              "Écrans de présentation, tableaux blancs & fibre",
              "3 cuisines & espaces détente pour vos invités"
            ]
          : [
              "Le Lauréat (6p): €120 / €200 excl. VAT · or €45 excl. VAT/hr",
              "Conquête (6p): €120 / €200 excl. VAT · or €35 excl. VAT/hr",
              "Colère (10p): €150 / €220 excl. VAT · or €50 excl. VAT/hr",
              "Diamants (10p): €220 ½-day / €380 full day · or €70 excl. VAT/hr",
              "Presentation displays, whiteboards & fast fiber",
              "3 kitchens & coffee lounges for your guests"
            ]
    },
    {
      id: "private-office",
      enquiryId: "office",
      tydeckUrl: null,
      name:
        language === "fr"
          ? "Bureaux Privatifs"
          : language === "en"
          ? "Private Offices"
          : "Oficinas Privadas",
      tagline:
        language === "fr"
          ? "Espaces fermés sur mesure pour votre équipe"
          : language === "en"
          ? "Tailored enclosed offices for your team"
          : "Despachos privados a medida",
      price: language === "fr" ? "Sur devis" : language === "en" ? "On Request" : "A consultar",
      tax: "",
      period:
        language === "fr"
          ? "Tarif personnalisé selon vos besoins"
          : language === "en"
          ? "Provided on request after a visit"
          : "Tarifa según necesidades",
      popular: false,
      onRequest: true,
      features:
        language === "fr"
          ? [
              "15+ bureaux privatifs fermés & meublés",
              "Moulures d'époque, cheminées & lumière naturelle",
              "Accès libre aux 3 cuisines, salons chill & salle de sport",
              "Configuration adaptée à la taille de votre équipe",
              "Fibre optique dédiée & accès 24h/24",
              "Visite privée sur rendez-vous"
            ]
          : [
              "15+ private enclosed furnished office suites",
              "Historic architecture, daylight & oak floors",
              "Full access to 3 kitchens, chill lounge & gym",
              "Tailored pricing based on your exact needs",
              "Dedicated fiber & 24/7 secure access",
              "Schedule a building or office tour"
            ]
    }
  ];

  return (
    <section id="tarifs" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12" data-reveal="fade-up">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-calve-slate mb-3">
            {t.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-calve-charcoal leading-tight tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-calve-muted mt-3 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6" data-reveal="stagger">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? "bg-calve-cream border-2 border-calve-slate shadow-md relative"
                  : "bg-white border border-calve-border hover:border-calve-slate/50 shadow-2xs hover:shadow-xs"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-calve-slate text-white text-[11px] font-bold tracking-wider uppercase shadow-xs whitespace-nowrap">
                  {language === "en" ? "2 Open Spaces · 30+ Desks" : language === "es" ? "2 Open Spaces · 30+ Puestos" : "2 Open Spaces · 30+ Postes"}
                </div>
              )}

              <div>
                <div className="mb-4">
                  <h3 className="font-bold text-xl tracking-tight text-calve-charcoal">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-calve-muted mt-1">
                    {plan.tagline}
                  </p>
                </div>

                <div className="py-4 my-2 border-y border-calve-border/60">
                  <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-calve-charcoal tabular-nums">
                      {plan.price}
                    </span>
                    {plan.tax && (
                      <span className="text-xs font-semibold text-calve-slate">
                        {plan.tax}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-calve-muted block mt-1">
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-2.5 my-5 text-xs sm:text-sm text-calve-charcoal">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-calve-slate shrink-0 mt-0.5" />
                      <span className="text-xs text-calve-charcoal/90 leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 space-y-2">
                {!plan.onRequest && "roomLinks" in plan && Array.isArray(plan.roomLinks) ? (
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-calve-muted text-center">
                      {language === "fr" ? "Réserver en direct sur Tydeck :" : "Book directly via Tydeck:"}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {plan.roomLinks.map((rl) => (
                        <a
                          key={rl.href}
                          href={rl.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-2.5 rounded-lg bg-calve-slate text-white hover:bg-calve-slate-dark text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
                        >
                          <span>{rl.label}</span>
                          <ExternalLink className="w-3 h-3 opacity-80" />
                        </a>
                      ))}
                    </div>
                  </div>
                ) : !plan.onRequest && plan.tydeckUrl ? (
                  <a
                    href={plan.tydeckUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs ${
                      plan.popular
                        ? "bg-calve-slate text-white hover:bg-calve-slate-dark"
                        : "bg-calve-slate text-white hover:bg-calve-slate-dark"
                    }`}
                  >
                    <span>{language === "fr" ? "Réserver sur Tydeck" : "Book via Tydeck"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={() => onOpenEnquiry(plan.enquiryId, `Pricing Book a Visit: ${plan.name}`)}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    plan.onRequest || ("directFormOnly" in plan && plan.directFormOnly)
                      ? "bg-calve-slate text-white hover:bg-calve-slate-dark shadow-xs"
                      : "bg-calve-stone/60 hover:bg-calve-stone text-calve-charcoal border border-calve-border"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {plan.onRequest
                      ? language === "fr"
                        ? "Planifier une visite (Sur devis)"
                        : "Book a Visit (On Request)"
                      : "directFormOnly" in plan && plan.directFormOnly
                      ? language === "fr"
                        ? "Demander ce poste / Visiter"
                        : "Request Desk / Book a Visit"
                      : language === "fr"
                      ? "Planifier une visite"
                      : "Book a Visit"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Guarantee / Note */}
        <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-calve-cream/70 border border-calve-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-calve-muted">
          <div>
            <span className="font-semibold text-calve-charcoal block">
              {t.commitmentNote}
            </span>
            <span className="text-xs text-calve-muted block mt-0.5">
              {t.disclaimer} · {t.viewContractInfo}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenEnquiry("office", "Pricing Footer Tour CTA")}
            className="text-xs font-bold uppercase tracking-wider text-calve-slate hover:text-calve-charcoal underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            {language === "fr" ? "Visiter tout l'immeuble →" : "Tour the entire building →"}
          </button>
        </div>
      </div>
    </section>
  );
}
