"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, Clock, Shield } from "lucide-react";
import MaisonLogo from "@/components/brand/MaisonLogo";
import { Language, CONTENT } from "@/data/content";

interface FooterProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenEnquiry: (spaceId?: string) => void;
}

export default function Footer({
  language,
  onLanguageChange,
  onOpenEnquiry
}: FooterProps) {
  const t = CONTENT[language].footer;

  return (
    <footer className="relative bg-calve-charcoal text-white pt-20 pb-12 border-t border-calve-slate-deep overflow-hidden">
      {/* Subtle Ambient Background Watermark */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-[40%] sm:top-1/3 -translate-y-1/2 select-none pointer-events-none text-right opacity-[0.05] sm:opacity-[0.035] leading-[0.76] font-black tracking-tighter lowercase text-white block overflow-hidden max-w-full"
      >
        <span className="text-[6rem] sm:text-[9rem] md:text-[11rem] xl:text-[14rem] block">maison</span>
        <span className="text-[6rem] sm:text-[9rem] md:text-[11rem] xl:text-[14rem] block -mt-5 sm:-mt-8 xl:-mt-12">tourny</span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand & Address */}
          <div className="lg:col-span-5 space-y-4">
            <MaisonLogo size="lg" light withTagline />
            <p className="text-sm text-stone-400 max-w-sm leading-relaxed">
              {t.brandTagline}
            </p>

            <div className="space-y-2 pt-2 text-xs text-stone-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-calve-slate-light shrink-0" />
                <span>{t.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-calve-slate-light shrink-0" />
                <span>{t.hoursDetail}</span>
              </div>
            </div>

            {/* Direct Tour CTA */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenEnquiry("office")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs text-white transition-colors cursor-pointer"
              >
                <span>{language === "fr" ? "Planifier une visite" : "Book a Private Building Tour"}</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-calve-slate-light">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <a href="#architecture" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Façade, Staircase & Shared Spaces"
                    : language === "es"
                    ? "Fachada, Escalera y Zonas Comunes"
                    : "Façade, Escalier & Espaces Communs"}
                </a>
              </li>
              <li>
                <a href="#espaces" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Private offices (Price on request)"
                    : language === "es"
                    ? "Despachos privados (A consultar)"
                    : "Bureaux privatifs (Sur devis)"}
                </a>
              </li>
              <li>
                <a href="#espaces" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Open space — 30 desks (€199 / €250)"
                    : language === "es"
                    ? "Open space — 30 puestos (199€ / 250€)"
                    : "Open space — 30 postes (199€ / 250€)"}
                </a>
              </li>
              <li>
                <a href="#espaces" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Day & half-day pass (€10 / €20)"
                    : language === "es"
                    ? "Pase día / media jornada (10€ / 20€)"
                    : "Pass ½ journée / journée (10€ / 20€ HT)"}
                </a>
              </li>
              <li>
                <a href="#espaces" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Meeting rooms (3 suites)"
                    : language === "es"
                    ? "Salas de reuniones (3 salas)"
                    : "Salles de réunion (3 salles)"}
                </a>
              </li>
              <li>
                <a href="#tarifs" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Pricing & Tydeck Booking"
                    : language === "es"
                    ? "Tarifas y Reserva Tydeck"
                    : "Tarifs & Réservation Tydeck"}
                </a>
              </li>
              <li>
                <a href="#localisation" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Location in Bordeaux Tourny"
                    : language === "es"
                    ? "Ubicación en Burdeos Tourny"
                    : "Plan d'accès Bordeaux Tourny"}
                </a>
              </li>
            </ul>
          </div>

          {/* CTA & Visit */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-calve-slate-light">
              {language === "en"
                ? "Tours & Inquiries"
                : language === "es"
                ? "Visitas & Consultas"
                : "Visites & Renseignements"}
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              {language === "en"
                ? "Come discover our private offices, monumental staircase, 30 open-space desks, kitchens, chill-out lounge, and private gym."
                : language === "es"
                ? "Venga a descubrir nuestros despachos privados, escalera señorial, open space, cocinas, zona chill y gimnasio privado."
                : "Venez découvrir nos bureaux privatifs, notre escalier d'époque, nos 30 postes open space, nos cuisines, salons chill et salle de sport."}
            </p>
            <div>
              <button
                onClick={() => onOpenEnquiry("office")}
                className="w-full py-3.5 px-6 rounded-xl bg-calve-slate hover:bg-calve-slate-dark text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs cursor-pointer"
              >
                {language === "en"
                  ? "Book a Visit at Maison Tourny"
                  : language === "es"
                  ? "Planificar una visita en Maison Tourny"
                  : "Planifier une visite à Maison Tourny"}
              </button>
            </div>
          </div>
        </div>

        {/* SEO Keyword Anchor Matrix (Natural, non-spammy) */}
        <div className="py-8 border-b border-white/10 text-[11px] text-stone-400 leading-relaxed">
          <span className="font-semibold text-stone-300 block mb-1">
            {language === "en"
              ? "Related searches in Bordeaux Tourny:"
              : language === "es"
              ? "Búsquedas relacionadas en Burdeos Tourny:"
              : "Recherches associées à Bordeaux Tourny :"}
          </span>
          <p>{t.bordeauxSeoText}</p>
        </div>

        {/* Bottom Bar: Copyright, Credits & Language Selector */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 relative z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span>© {new Date().getFullYear()} Maison Tourny Bordeaux. {t.rights}</span>
            <span className="text-stone-600">·</span>
            <span>
              {language === "en" ? "Created by" : language === "es" ? "Creado por" : "Créé par"}{" "}
              <a
                href="https://euroitechnology.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white font-medium transition-colors underline decoration-stone-700 hover:decoration-white underline-offset-4"
              >
                EURO IT
              </a>
            </span>
            <span className="text-stone-600">·</span>
            <Link
              href="/admin/login"
              onClick={() => {
                if (typeof window !== "undefined") {
                  sessionStorage.setItem("mc_login_return_url", window.location.pathname + window.location.hash);
                  sessionStorage.setItem("mc_login_return_scroll", String(window.scrollY));
                }
              }}
              className="text-stone-500 hover:text-stone-300 transition-colors underline decoration-stone-700 underline-offset-4"
            >
              {language === "en" ? "Admin Portal" : language === "es" ? "Portal Admin" : "Portail Admin"}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-stone-400">
              {language === "en" ? "Language:" : language === "es" ? "Idioma:" : "Langue :"}
            </span>
            {(["fr", "en"] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => onLanguageChange(lang)}
                className={`uppercase px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  language === lang
                    ? "bg-calve-slate text-white"
                    : "text-stone-400 hover:text-white"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>


    </footer>
  );
}
