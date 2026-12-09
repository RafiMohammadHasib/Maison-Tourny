"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Landmark,
  ArrowUpRight,
  MapPin
} from "lucide-react";
import { Language } from "@/data/content";

interface BuildingShowcaseProps {
  language: Language;
  onOpenEnquiry?: (spaceId?: string, source?: string) => void;
}

interface PhotoItem {
  id: string;
  src: string;
  tag: { fr: string; en: string; es: string };
  label: { fr: string; en: string; es: string };
}

export default function BuildingShowcase({ language, onOpenEnquiry }: BuildingShowcaseProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos: PhotoItem[] = [
    {
      id: "staircase-grand",
      src: "/images/tourny/building/staircase-grand.png",
      tag: { fr: "Escalier Monumental", en: "Grand Staircase", es: "Escalera Monumental" },
      label: {
        fr: "Grand escalier monumental en pierre & ferronnerie d'art",
        en: "Monumental stone staircase & wrought-iron balustrade",
        es: "Escalera monumental de piedra y forja artística"
      }
    },
    {
      id: "facade-front",
      src: "/images/tourny/building/facade-front.png",
      tag: { fr: "Façade Historique", en: "Historic Façade", es: "Fachada Histórica" },
      label: {
        fr: "Façade emblématique en pierre blonde du XVIIIe siècle",
        en: "Iconic 18th-century Bordeaux limestone exterior façade",
        es: "Emblemática fachada histórica del siglo XVIII"
      }
    },
    {
      id: "entry-welcome",
      src: "/images/tourny/building/entry-welcome.png",
      tag: { fr: "Hall d'Accueil", en: "Entrance Lobby", es: "Vestíbulo" },
      label: {
        fr: "Hall d'entrée en pierre & espace d'accueil dès l'arrivée",
        en: "Stone entrance hall & curated reception desk",
        es: "Vestíbulo de entrada en piedra y recepción"
      }
    },
    {
      id: "staircase-aerial",
      src: "/images/tourny/building/staircase-aerial.png",
      tag: { fr: "Vue Plongeante", en: "Aerial View", es: "Vista Aérea" },
      label: {
        fr: "Vue plongeante sur la cage d'escalier et les suspensions design",
        en: "Aerial stairwell perspective with sculptural copper lighting",
        es: "Vista aérea de la escalera y luminarias escultóricas"
      }
    },
    {
      id: "staircase-landing",
      src: "/images/tourny/building/staircase-landing.png",
      tag: { fr: "Paliers & Moulures", en: "Upper Landings", es: "Rellanos" },
      label: {
        fr: "Palier d'étage et boiseries architecturales préservées",
        en: "Upper landing with preserved historic wall panelling",
        es: "Rellano superior con molduras históricas preservadas"
      }
    },
    {
      id: "facade-angle",
      src: "/images/tourny/building/facade-angle.png",
      tag: { fr: "Quartier Tourny", en: "Tourny District", es: "Barrio Tourny" },
      label: {
        fr: "Architecture d'angle au 30 Allées de Tourny à Bordeaux",
        en: "Landmark corner architecture at 30 Allées de Tourny, Bordeaux",
        es: "Arquitectura de esquina en 30 Allées de Tourny, Burdeos"
      }
    }
  ];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) => (i !== null && i > 0 ? i - 1 : photos.length - 1));
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i !== null && i < photos.length - 1 ? i + 1 : 0));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, photos.length]);

  const renderBentoPhotoCard = (photoIndex: number, className: string) => {
    const item = photos[photoIndex];
    return (
      <button
        type="button"
        onClick={() => setLightboxIndex(photoIndex)}
        aria-label={item.label[language]}
        className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-calve-stone/40 border border-calve-border/80 hover:border-calve-slate shadow-xs hover:shadow-xl transition-[border-color,box-shadow] duration-300 text-left cursor-pointer ${className}`}
      >
        <img
          src={item.src}
          alt={item.label[language]}
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/15 pointer-events-none" />

        {/* Top Row: Tag Pill */}
        <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-calve-charcoal shadow-2xs border border-white/70">
            {item.tag[language]}
          </span>
        </div>

        {/* Bottom Caption */}
        <div className="absolute bottom-3.5 left-4 right-4 z-10 pointer-events-none">
          <p className="text-white text-xs sm:text-sm font-medium leading-snug drop-shadow-md">
            {item.label[language]}
          </p>
        </div>
      </button>
    );
  };

  return (
    <section
      id="architecture"
      className="relative overflow-hidden py-14 sm:py-20 bg-white border-b border-calve-border/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          data-reveal="fade-up"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] uppercase text-calve-charcoal bg-calve-slate/20 border border-calve-slate/45 px-3.5 py-1 rounded-full mb-3">
              <Landmark className="w-3.5 h-3.5" />
              <span>
                {language === "fr"
                  ? "L'Adresse & Son Architecture"
                  : language === "es"
                    ? "El Edificio y Su Arquitectura"
                    : "Architecture & Landmark Building"}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-calve-charcoal tracking-tight leading-[1.12]">
              {language === "fr"
                ? "Un escalier monumental et une façade bordelaise d'exception"
                : language === "es"
                  ? "Una escalera monumental y una fachada bordelesa única"
                  : "An iconic stone staircase and historic Bordeaux façade"}
            </h2>
            <p className="text-sm sm:text-base text-calve-muted mt-3 leading-relaxed">
              {language === "fr"
                ? "Dès le seuil franchi au 30 Allées de Tourny, l'immeuble du XVIIIe siècle dévoile ses 900 m² baignés de lumière autour d'un spectaculaire escalier en ferronnerie d'art."
                : language === "es"
                  ? "Desde la entrada en 30 Allées de Tourny, este edificio del siglo XVIII de 900 m² revela una espectacular escalera señorial que conecta todas las plantas."
                  : "Step inside 30 Allées de Tourny: an 18th-century, 900 sqm Bordeaux residence anchored by a classic limestone exterior and a sculptural stone staircase rising through every floor."}
            </p>
          </div>
          <span className="text-xs font-medium text-calve-muted shrink-0">
            {language === "fr"
              ? "Cliquez sur une photo pour l'afficher en grand"
              : language === "es"
                ? "Haga clic en una foto para ampliar"
                : "Click any photo to view full screen"}
          </span>
        </div>

        {/* ============================================================ */}
        {/* EDITORIAL ARCHITECTURAL BENTO GRID (6 Photos + Spec Tile)    */}
        {/* ============================================================ */}
        <div className="space-y-4 lg:space-y-5" data-reveal="stagger">
          {/* Upper Bento Row: 2 Tall Focal Photos + Stacked Lobby & Heritage Tile */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">
            {renderBentoPhotoCard(
              0,
              "md:col-span-6 lg:col-span-5 h-[320px] sm:h-[380px] lg:h-[460px]"
            )}

            {renderBentoPhotoCard(
              1,
              "md:col-span-6 lg:col-span-4 h-[320px] sm:h-[380px] lg:h-[460px]"
            )}

            {/* Right Stack: Entrance Lobby Photo + Brand Heritage Spec Card */}
            <div className="md:col-span-12 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 lg:gap-5 lg:h-[460px]">
              {renderBentoPhotoCard(2, "h-[220px] sm:h-[240px] lg:h-full")}

              {/* Architectural Spec & Tour Bento Tile */}
              <div className="rounded-2xl sm:rounded-3xl bg-calve-cream/75 border border-calve-border p-5 flex flex-col justify-between min-h-[210px] lg:h-full">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-calve-charcoal bg-calve-slate/25 border border-calve-slate/50 px-2.5 py-0.5 rounded-full">
                      <span>{language === "en" ? "18th Century" : language === "es" ? "Siglo XVIII" : "XVIIIe Siècle"}</span>
                      <span>·</span>
                      <span>900 m²</span>
                    </span>
                    <MapPin className="w-3.5 h-3.5 text-calve-slate shrink-0" />
                  </div>

                  <div>
                    <h3 className="text-base font-extrabold text-calve-charcoal tracking-tight leading-snug">
                      30 Allées de Tourny
                    </h3>
                    <p className="text-[11px] text-calve-muted mt-1 leading-relaxed">
                      {language === "en"
                        ? "15 private offices · 2 open spaces · 4 meeting rooms · 3 kitchens & gym"
                        : language === "es"
                          ? "15 oficinas · 2 open spaces · 4 salas · 3 cocinas y gimnasio"
                          : "15 bureaux privatifs · 2 open spaces · 4 salles · 3 cuisines & salle de sport"}
                    </p>
                  </div>
                </div>

                {onOpenEnquiry && (
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry("entire-building", "Architecture Bento Tour CTA")}
                    className="mt-4 w-full py-2.5 px-4 rounded-xl bg-calve-slate hover:bg-calve-slate-dark text-white text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-[0.98]"
                  >
                    <span>
                      {language === "en"
                        ? "Book a private tour"
                        : language === "es"
                          ? "Visitar el edificio"
                          : "Visiter l'immeuble"}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Lower Bento Row: 3 Panoramic Detail Perspectives */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
            {renderBentoPhotoCard(3, "h-[220px] sm:h-[230px] lg:h-[260px]")}
            {renderBentoPhotoCard(4, "h-[220px] sm:h-[230px] lg:h-[260px]")}
            {renderBentoPhotoCard(5, "h-[220px] sm:h-[230px] lg:h-[260px]")}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[lightboxIndex].label[language]}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-black rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-calve-slate text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((i) => (i !== null && i > 0 ? i - 1 : photos.length - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-calve-slate text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((i) => (i !== null && i < photos.length - 1 ? i + 1 : 0))}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-calve-slate text-white flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-center p-3 max-h-[82vh]">
              <img
                src={photos[lightboxIndex].src}
                alt={photos[lightboxIndex].label[language]}
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-2xl"
              />
            </div>
            <div className="px-6 py-3 bg-black/85 border-t border-white/10 flex items-center justify-between text-xs text-white">
              <span className="font-semibold">{photos[lightboxIndex].label[language]}</span>
              <span className="font-mono text-white/60">
                {String(lightboxIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
