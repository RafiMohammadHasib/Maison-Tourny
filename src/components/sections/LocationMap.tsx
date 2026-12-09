"use client";

import React from "react";
import { MapPin, Navigation, Train, Car, Bike, ExternalLink } from "lucide-react";
import { Language, CONTENT } from "@/data/content";

const GOOGLE_MAPS_PLACE_URL = "https://maps.app.goo.gl/cu9M6MCnkcL1XZqQA";

interface LocationMapProps {
  language: Language;
}

export default function LocationMap({ language }: LocationMapProps) {
  const t = CONTENT[language].locationSection;

  const embedUrl = `https://www.google.com/maps?q=Coworking+Maison+Tourny,+30+All%C3%A9es+de+Tourny,+33000+Bordeaux&ll=44.8438889,-0.5766667&z=18&t=m&hl=${language}&output=embed`;

  return (
    <section id="localisation" className="py-12 sm:py-16 bg-calve-cream border-t border-calve-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10 sm:mb-12" data-reveal="fade-up">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-calve-slate mb-3">
            {t.tag}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-calve-charcoal leading-tight tracking-tight">
            {t.title}
          </h2>
          <div className="flex items-center gap-2 text-sm sm:text-base font-semibold text-calve-slate mt-2">
            <MapPin className="w-4 h-4 text-calve-slate" />
            <span>{t.address}</span>
          </div>
          <p className="text-sm sm:text-base text-calve-muted mt-3 leading-relaxed">
            {t.description}
          </p>
        </div>

        {/* Grid: Transit & Neighborhood Points + Visual Map Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Transit Details */}
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between" data-reveal="fade-up">
            <div className="space-y-4" data-reveal="stagger">
              <h3 className="text-base font-semibold text-calve-charcoal mb-4">
                {t.accessTitle}
              </h3>

              {t.accessItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white border border-calve-border hover:border-calve-slate/50 transition-colors shadow-2xs space-y-1.5"
                >
                  <div className="flex items-center gap-2.5">
                    {idx === 0 ? (
                      <Train className="w-4 h-4 text-calve-slate" />
                    ) : idx === 1 ? (
                      <Car className="w-4 h-4 text-emerald-700" />
                    ) : idx === 2 ? (
                      <Bike className="w-4 h-4 text-calve-slate" />
                    ) : (
                      <Navigation className="w-4 h-4 text-calve-accent" />
                    )}
                    <h4 className="text-xs font-bold uppercase tracking-wider text-calve-charcoal">
                      {item.mode}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-calve-muted pl-6 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-calve-slate hover:bg-calve-slate-dark text-white text-xs font-bold tracking-wider uppercase transition-all shadow-xs cursor-pointer"
              >
                <span>{t.ctaDirections}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Google Maps View Card */}
          <div className="lg:col-span-6 min-h-[430px] lg:min-h-[480px] rounded-3xl overflow-hidden border border-calve-border bg-calve-stone/40 shadow-sm relative flex flex-col justify-end">
            <iframe
              key={language}
              title="Coworking Maison Tourny — 30 Allées de Tourny, 33000 Bordeaux"
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />

            {/* Bottom Quick Transit & Place Link Card */}
            <div className="relative z-10 px-4 pb-6 pt-2 mt-auto pointer-events-none">
              <div className="bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-calve-border shadow-md flex items-center justify-between gap-4 pointer-events-auto">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-calve-muted block">
                    {language === "en"
                      ? "Nearest transit stops"
                      : language === "es"
                        ? "Paradas más cercanas"
                        : "Stations les plus proches"}
                  </span>
                  <span className="text-xs font-semibold text-calve-charcoal">
                    Tram B, C & D · Quinconces / Grand Théâtre
                  </span>
                </div>
                <a
                  href={GOOGLE_MAPS_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-calve-slate hover:bg-calve-slate-dark text-white text-xs font-bold transition-colors shrink-0"
                >
                  <span>
                    {language === "en" ? "Directions →" : language === "es" ? "Cómo llegar →" : "Itinéraire →"}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
