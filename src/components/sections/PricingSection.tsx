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
          ? "Demi-journée ou journée complète (30 postes)"
          : language === "en"
          ? "Half-day or full-day drop-in access (30 desks)"
          : "Acceso por media jornada o día completo",
      price: language === "fr" || language === "es" ? "10€ / 20€" : "€10 / €20",
      tax: language === "fr" ? "HT" : language === "es" ? "+ IVA" : "excl. VAT",
      period:
        language === "fr"
          ? "demi-journée (10€) / journée (20€)"
          : language === "en"
          ? "half-day (€10) / full day (€20)"
          : "media jornada (10€) / día (20€)",
      popular: false,
      onRequest: false,
      features:
        language === "fr"
          ? [
              "10€ HT la demi-journée · 20€ HT la journée",
              "Accès aux 30 postes lumineux en open space",
              "Cuisines équipées & bar à café inclus",
              "Espaces détente chill-out accessibles",
              "Salle de sport privée sur place incluse",
              "Fibre optique ultra-rapide"
            ]
          : [
              "€10 excl. VAT half-day · €20 excl. VAT full day",
              "Seat in our bright 30-desk coworking space",
              "Full access to equipped kitchens & coffee bars",
              "Sunlit chill-out lounges included",
              "Complimentary access to private on-site gym",
              "High-speed dedicated fiber Wi-Fi"
            ]
    },
    {
      id: "open-space-monthly",
      enquiryId: "open-space",
      tydeckUrl: null,
      directFormOnly: true,
      name:
        language === "fr"
          ? "Open Space — À l'Année / Mensuel"
          : language === "en"
          ? "Open Space — Year-Round / Monthly"
          : "Open Space — Anual / Mensual",
      tagline:
        language === "fr"
          ? "30 postes au total · Offre 10 premiers postes"
          : language === "en"
          ? "30 desks total · Launch rate on first 10"
          : "30 puestos totales · Tarifa especial",
      price: language === "fr" || language === "es" ? "199€ / 250€" : "€199 / €250",
      tax: language === "fr" ? "HT" : language === "es" ? "+ IVA" : "excl. VAT",
      period:
        language === "fr"
          ? "par mois (199€ 10 premiers postes, puis 250€)"
          : language === "en"
          ? "per month (€199 first 10 desks · €250 after)"
          : "al mes (199€ 10 primeros · luego 250€)",
      popular: true,
      onRequest: false,
      features:
        language === "fr"
          ? [
              "199€ HT/mois pour les 10 premiers postes",
              "250€ HT/mois pour les 20 postes suivants",
              "Accès sécurisé 24h/24 et 7j/7",
              "Cuisines équipées, salons chill & salle de sport",
              "Éclairage individuel & rangements",
              "Demande directe et visite via notre formulaire"
            ]
          : [
              "€199 excl. VAT/mo for the first 10 desks",
              "€250 excl. VAT/mo for the remaining 20 desks",
              "24/7 secure member access",
              "Kitchens, chill-out lounges & gym included",
              "Ergonomic chairs & personal desk storage",
              "Direct request & tour via our website form"
            ]
    },
    {
      id: "meeting-rooms",
      enquiryId: "meeting-room",
      tydeckUrl: meetingTydeck,
      roomLinks: [
        { label: language === "fr" ? "Salle 1 (6p)" : "Room 1 (6p)", href: TYDECK_URLS.meetingRoom1 },
        { label: language === "fr" ? "Salle 2 (6p)" : "Room 2 (6p)", href: TYDECK_URLS.meetingRoom2 },
        { label: language === "fr" ? "Salle 3 (10p)" : "Room 3 (10p)", href: TYDECK_URLS.meetingRoom3 },
        { label: language === "fr" ? "Salle 4 (10p)" : "Room 4 (10p)", href: TYDECK_URLS.meetingRoom4 },
      ],
      name:
        language === "fr"
          ? "Salles de Réunion (4 salles)"
          : language === "en"
          ? "Meeting Rooms (4 suites)"
          : "Salas de Reuniones (4 salas)",
      tagline:
        language === "fr"
          ? "2 petites salles, 1 grande table en bois & 1 salon"
          : language === "en"
          ? "2 smaller rooms, 1 large wooden-table & lounge room"
          : "2 salas medianas, 1 gran sala de madera y salón",
      price: language === "fr" || language === "es" ? "120€ – 220€" : "€120 – €220",
      tax: language === "fr" ? "HT" : language === "es" ? "+ IVA" : "excl. VAT",
      period:
        language === "fr"
          ? "Petites: 120€/200€ · Grande: 150€/220€ (½j / journée)"
          : language === "en"
          ? "Small: €120/€200 · Large: €150/€220 (½ day / full day)"
          : "Mediana: 120€/200€ · Grande: 150€/220€",
      popular: false,
      onRequest: false,
      features:
        language === "fr"
          ? [
              "2 petites salles : 120€ HT ½j / 200€ HT journée",
              "Grande salle (table bois) : 150€ HT ½j / 220€ HT journée",
              "Écrans de présentation & tableaux blancs",
              "Fibre haut débit & climatisation",
              "Cuisines & espaces détente pour vos invités",
              "Réservation directe via Tydeck ou visite"
            ]
          : [
              "2 smaller rooms: €120 ½-day / €200 full day excl. VAT",
              "Large wooden-table room: €150 ½-day / €220 full day",
              "Presentation displays & whiteboards",
              "High-speed fiber & air conditioning",
              "Shared kitchen & coffee access for guests",
              "Direct Tydeck reservation or pre-visit tour"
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
              "Bureaux privatifs fermés & meublés",
              "Moulures d'époque, cheminées & lumière naturelle",
              "Accès libre cuisines, salons chill & salle de sport",
              "Configuration adaptée à la taille de votre équipe",
              "Fibre optique dédiée & accès 24h/24",
              "Visite privée sur rendez-vous"
            ]
          : [
              "Private enclosed furnished office suites",
              "Historic architecture, daylight & oak floors",
              "Full access to kitchens, chill lounge & gym",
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
                  {language === "en" ? "10 Launch Desks at €199" : language === "es" ? "10 puestos a 199€" : "10 premiers postes à 199€"}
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
                          className="py-2 px-2.5 rounded-lg bg-calve-charcoal text-white hover:bg-calve-slate text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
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
                        : "bg-calve-charcoal text-white hover:bg-calve-slate"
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
                      ? "bg-calve-charcoal text-white hover:bg-calve-slate shadow-xs"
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
