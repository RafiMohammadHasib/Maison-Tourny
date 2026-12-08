"use client";

import React, { useState, useEffect } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight, Landmark } from "lucide-react";
import { Language } from "@/data/content";

interface BuildingShowcaseProps {
  language: Language;
  onOpenEnquiry?: (spaceId?: string, source?: string) => void;
}

interface GalleryPhoto {
  src: string;
  badge: { fr: string; en: string; es: string };
  label: { fr: string; en: string; es: string };
}

export default function BuildingShowcase({ language }: BuildingShowcaseProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos: GalleryPhoto[] = [
    {
      src: "/images/tourny/building/staircase-grand.png",
      badge: {
        fr: "Escalier Monumental",
        en: "Grand Staircase",
        es: "Escalera Señorial"
      },
      label: {
        fr: "Grand escalier en pierre & ferronnerie d'art",
        en: "Sculptural stone staircase & wrought-iron balustrade",
        es: "Escalera monumental de piedra y forja artística"
      }
    },
    {
      src: "/images/tourny/building/facade-front.png",
      badge: {
        fr: "Façade Historique",
        en: "Exterior Façade",
        es: "Fachada Histórica"
      },
      label: {
        fr: "Façade emblématique en pierre blonde de Bordeaux",
        en: "Iconic Bordeaux limestone exterior façade",
        es: "Emblemática fachada en piedra de Burdeos"
      }
    },
    {
      src: "/images/tourny/building/staircase-aerial.png",
      badge: {
        fr: "Vue Plongeante",
        en: "Aerial View",
        es: "Vista Aérea"
      },
      label: {
        fr: "Cage d'escalier et luminaires en cuivre",
        en: "Aerial stairwell view with copper lighting",
        es: "Vista cenital y luminarias escultóricas"
      }
    },
    {
      src: "/images/tourny/building/login-lobby.jpg",
      badge: {
        fr: "Hall d'Accueil",
        en: "Grand Lobby",
        es: "Vestíbulo"
      },
      label: {
        fr: "Hall d'entrée en pierre & espace d'accueil",
        en: "Marble-floored reception lobby & entry desk",
        es: "Recepción principal y suelo de piedra"
      }
    },
    {
      src: "/images/tourny/building/staircase-landing.png",
      badge: {
        fr: "Paliers & Moulures",
        en: "Heritage Landing",
        es: "Rellanos"
      },
      label: {
        fr: "Palier d'étage et boiseries XIXe préservées",
        en: "Upper landing with preserved 19th-century panelling",
        es: "Rellano superior con molduras del siglo XIX"
      }
    },
    {
      src: "/images/tourny/building/facade-angle.png",
      badge: {
        fr: "Quartier Tourny",
        en: "Tourny Corner",
        es: "Barrio Tourny"
      },
      label: {
        fr: "Architecture d'angle au cœur de Bordeaux Tourny",
        en: "Landmark corner architecture in Bordeaux Tourny",
        es: "Arquitectura señorial en Burdeos Tourny"
      }
    }
  ];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev !== null && prev > 0 ? prev - 1 : photos.length - 1
        );
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev !== null && prev < photos.length - 1 ? prev + 1 : 0
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, photos.length]);

  const renderTile = (photo: GalleryPhoto, idx: number, className: string) => (
    <button
      key={photo.src}
      type="button"
      onClick={() => setLightboxIndex(idx)}
      className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-stone-900 ring-1 ring-black/8 shadow-[0_8px_28px_-6px_rgba(23,33,35,0.12)] hover:shadow-[0_18px_40px_-10px_rgba(23,33,35,0.22)] transition-shadow duration-500 text-left cursor-pointer w-full ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.label[language]}
        className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-700 ease-out"
      />

      {/* Crisp Editorial Legibility Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/15 opacity-90 group-hover:opacity-95 transition-opacity pointer-events-none" />

      {/* Top Subtle Eyebrow Pill */}
      <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-10 pointer-events-none">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold tracking-wide text-calve-charcoal shadow-xs">
          {photo.badge[language]}
        </span>
      </div>

      {/* Expand Icon Pill (top-right, clean glass hover emphasis) */}
      <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 pointer-events-none">
        <span className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-md text-white/90 group-hover:bg-white group-hover:text-calve-charcoal flex items-center justify-center transition-colors duration-200 shadow-xs">
          <Maximize2 className="w-3.5 h-3.5" />
        </span>
      </div>

      {/* Bottom Editorial Caption */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 z-10 pointer-events-none">
        <p className="text-white text-xs sm:text-sm font-semibold tracking-tight leading-snug drop-shadow-sm line-clamp-2">
          {photo.label[language]}
        </p>
      </div>
    </button>
  );

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <section id="architecture" className="py-14 sm:py-20 bg-white border-b border-calve-border/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10" data-reveal="fade-up">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-calve-slate mb-2.5">
              <Landmark className="w-3.5 h-3.5" />
              <span>
                {language === "fr"
                  ? "L'Adresse & Son Architecture"
                  : language === "es"
                  ? "El Edificio y Su Arquitectura"
                  : "Architecture & Landmark Building"}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-calve-charcoal tracking-tight leading-[1.1]">
              {language === "fr"
                ? "Un escalier monumental et une façade bordelaise d'exception"
                : language === "es"
                ? "Una escalera monumental y una fachada bordelesa única"
                : "An iconic stone staircase and historic Bordeaux façade"}
            </h2>
            <p className="text-sm sm:text-base text-calve-muted mt-3 leading-relaxed">
              {language === "fr"
                ? "Dès le seuil franchi, l'hôtel particulier dévoile une façade classique en pierre blonde et un spectaculaire escalier en ferronnerie d'art desservant l'ensemble des étages."
                : language === "es"
                ? "Desde la entrada, el edificio despliega una fachada histórica en piedra y una espectacular escalera señorial que conecta todas las plantas."
                : "Step inside a landmark Bordeaux residence anchored by a classic limestone exterior and a dramatic sculpted stone staircase rising through every floor."}
            </p>
          </div>
          <div className="text-xs font-medium text-calve-muted shrink-0 hidden sm:block">
            {language === "fr"
              ? "Cliquez sur une vue pour l'afficher en 4K"
              : language === "es"
              ? "Haga clic en cualquier vista para ampliar"
              : "Click any architectural view to inspect in 4K"}
          </div>
        </div>

        {/* Modern Editorial Architectural Mosaic */}
        <div className="space-y-4 sm:space-y-5" data-reveal="stagger">
          {/* Row 1: Hero Staircase Feature (7 cols) + Exterior Façade & Aerial (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:h-[520px]">
            <div className="lg:col-span-7 h-full">
              {renderTile(photos[0], 0, "aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full")}
            </div>
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 sm:gap-5 h-full">
              {renderTile(photos[1], 1, "aspect-[4/3] lg:aspect-auto lg:h-full")}
              {renderTile(photos[2], 2, "aspect-[4/3] lg:aspect-auto lg:h-full")}
            </div>
          </div>

          {/* Row 2: 3 Equal Panoramic Frames */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {renderTile(photos[3], 3, "aspect-[4/3] sm:aspect-[16/11] lg:h-[250px]")}
            {renderTile(photos[4], 4, "aspect-[4/3] sm:aspect-[16/11] lg:h-[250px]")}
            {renderTile(photos[5], 5, "aspect-[4/3] sm:aspect-[16/11] lg:h-[250px]")}
          </div>
        </div>
      </div>

      {/* Fullscreen 4K Architectural Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label[language]}
        >
          <div
            className="relative max-w-5xl w-full bg-black rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/65 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label={language === "fr" ? "Fermer" : language === "es" ? "Cerrar" : "Close"}
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((i) => (i !== null && i > 0 ? i - 1 : photos.length - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/65 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label={language === "fr" ? "Précédent" : language === "es" ? "Anterior" : "Previous"}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((i) => (i !== null && i < photos.length - 1 ? i + 1 : 0))}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/65 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label={language === "fr" ? "Suivant" : language === "es" ? "Siguiente" : "Next"}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-center p-3 sm:p-5 max-h-[82vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.label[language]}
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-2xl"
              />
            </div>
            <div className="px-6 py-3.5 bg-black/85 border-t border-white/10 flex items-center justify-between text-xs text-white gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider shrink-0">
                  {activePhoto.badge[language]}
                </span>
                <span className="font-semibold truncate">{activePhoto.label[language]}</span>
              </div>
              <span className="font-mono text-white/60 shrink-0">
                {String(lightboxIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
