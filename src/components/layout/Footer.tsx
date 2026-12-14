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
    <footer className="relative bg-calve-slate text-calve-charcoal pt-20 pb-12 border-t border-calve-slate-dark/30 overflow-hidden">
      {/* Subtle Ambient Background Watermark */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-[40%] sm:top-1/3 -translate-y-1/2 select-none pointer-events-none text-right opacity-[0.14] leading-[0.76] font-black tracking-tighter lowercase text-white block overflow-hidden max-w-full"
        style={{ fontFamily: '"Meizola Black Semi Condensed", "Meizola", var(--font-sans), sans-serif' }}
      >
        <span className="text-[6rem] sm:text-[9rem] md:text-[11rem] xl:text-[14rem] block">maison</span>
        <span className="text-[6rem] sm:text-[9rem] md:text-[11rem] xl:text-[14rem] block -mt-5 sm:-mt-8 xl:-mt-12">tourny</span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade-up" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-calve-slate-deep/15">
          {/* Brand & Address */}
          <div className="lg:col-span-5 space-y-4">
            <MaisonLogo size="lg" light withTagline />
            <p className="text-sm text-calve-charcoal/85 max-w-sm leading-relaxed font-medium">
              {t.brandTagline}
            </p>

            <div className="space-y-2 pt-2 text-xs text-calve-charcoal/90 font-medium">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-white shrink-0" />
                <span>{t.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white shrink-0" />
                <span>{t.hoursDetail}</span>
              </div>
            </div>

            {/* Direct Tour CTA & Instagram */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenEnquiry("office")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-calve-charcoal font-bold text-xs transition-colors cursor-pointer shadow-2xs"
              >
                <span>{language === "fr" ? "Planifier une visite" : "Book a Private Building Tour"}</span>
              </button>
              <a
                href="https://www.instagram.com/maisontournybordeaux/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @maisontournybordeaux"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-calve-charcoal font-bold text-xs transition-colors shadow-2xs"
              >
                <svg
                  className="w-3.5 h-3.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@maisontournybordeaux</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-calve-charcoal/90 font-medium">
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
                    ? "15+ Private offices (Price on request)"
                    : language === "es"
                    ? "15+ Despachos privados (A consultar)"
                    : "15+ Bureaux privatifs (Sur devis)"}
                </a>
              </li>
              <li>
                <a href="#espaces" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Open space — 30+ desks (€250/mo)"
                    : language === "es"
                    ? "Open space — 30+ puestos (250€/mes)"
                    : "Open space — 30+ postes (250€ HT/mois)"}
                </a>
              </li>
              <li>
                <a href="#espaces" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Passes: €10 ½-day / €20 day / €180 (10d)"
                    : language === "es"
                    ? "Pases: 10€ ½d / 20€ día / 180€ (10d)"
                    : "Pass 10€ ½j / 20€ jour / 180€ les 10j"}
                </a>
              </li>
              <li>
                <a href="#espaces" className="hover:text-white transition-colors">
                  {language === "en"
                    ? "Meeting rooms (4 suites from €35/hr)"
                    : language === "es"
                    ? "Salas de reuniones (4 salas desde 35€/h)"
                    : "Salles de réunion (4 salles dès 35€ HT/h)"}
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
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {language === "en"
                ? "Tours & Inquiries"
                : language === "es"
                ? "Visitas & Consultas"
                : "Visites & Renseignements"}
            </h4>
            <p className="text-xs text-calve-charcoal/85 font-medium leading-relaxed">
              {language === "en"
                ? "Come discover our 15 private offices, monumental staircase, 30+ open-space desks, 3 kitchens, chill-out lounge, and private gym."
                : language === "es"
                ? "Venga a descubrir nuestras 15 oficinas privadas, escalera señorial, 30+ puestos open space, 3 cocinas, zona chill y gimnasio privado."
                : "Venez découvrir nos 15 bureaux privatifs, notre escalier d'époque, nos 30+ postes open space, nos 3 cuisines, salons chill et salle de sport."}
            </p>
            <div>
              <button
                onClick={() => onOpenEnquiry("office")}
                className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-calve-cream text-calve-charcoal text-xs font-bold uppercase tracking-wider transition-colors shadow-xs cursor-pointer"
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
        <div className="py-8 border-b border-calve-slate-deep/15 text-[11px] text-calve-charcoal/80 leading-relaxed">
          <span className="font-bold text-white block mb-1">
            {language === "en"
              ? "Related searches in Bordeaux Tourny:"
              : language === "es"
              ? "Búsquedas relacionadas en Burdeos Tourny:"
              : "Recherches associées à Bordeaux Tourny :"}
          </span>
          <p>{t.bordeauxSeoText}</p>
        </div>

        {/* Bottom Bar: Copyright, Credits & Language Selector */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-calve-charcoal/80 relative z-10">
          <div className="flex items-center gap-2 flex-wrap">
            <span>© {new Date().getFullYear()} Maison Tourny Bordeaux. {t.rights}</span>
            <span className="text-white/60">·</span>
            <span>
              {language === "en" ? "Created by" : language === "es" ? "Creado por" : "Créé par"}{" "}
              <a
                href="https://euroitechnology.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-calve-charcoal font-bold transition-colors underline decoration-white/60 underline-offset-4"
              >
                EURO IT
              </a>
            </span>
            <span className="text-white/60">·</span>
            <Link
              href="/admin/login"
              onClick={() => {
                if (typeof window !== "undefined") {
                  sessionStorage.setItem("mc_login_return_url", window.location.pathname + window.location.hash);
                  sessionStorage.setItem("mc_login_return_scroll", String(window.scrollY));
                }
              }}
              className="text-calve-charcoal/85 hover:text-white font-semibold transition-colors underline decoration-calve-charcoal/30 underline-offset-4"
            >
              {language === "en" ? "Admin Portal" : language === "es" ? "Portal Admin" : "Portail Admin"}
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-calve-charcoal/80 font-medium">
              {language === "en" ? "Language:" : language === "es" ? "Idioma:" : "Langue :"}
            </span>
            {(["fr", "en"] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => onLanguageChange(lang)}
                className={`uppercase px-2.5 py-0.5 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  language === lang
                    ? "bg-white text-calve-charcoal shadow-2xs"
                    : "text-calve-charcoal/80 hover:text-white"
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
