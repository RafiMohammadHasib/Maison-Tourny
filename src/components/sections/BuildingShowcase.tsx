"use client";

import React, { useState } from "react";
import { Maximize2, X, ChevronLeft, ChevronRight, Landmark } from "lucide-react";
import { Language } from "@/data/content";

interface BuildingShowcaseProps {
  language: Language;
  onOpenEnquiry?: (spaceId?: string, source?: string) => void;
}

interface PhotoItem {
  src: string;
  tag: { fr: string; en: string; es: string };
  label: { fr: string; en: string; es: string };
}

export default function BuildingShowcase({ language }: BuildingShowcaseProps) {
  const [staircaseIdx, setStaircaseIdx] = useState(0);
  const [facadeIdx, setFacadeIdx] = useState(0);
  const [lightboxPhotos, setLightboxPhotos] = useState<PhotoItem[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const staircasePhotos: PhotoItem[] = [
    {
      src: "/images/tourny/building/staircase-grand.png",
      tag: { fr: "Escalier Monumental", en: "Grand Staircase", es: "Escalera Monumental" },
      label: {
        fr: "Grand escalier monumental en pierre & ferronnerie d'art",
        en: "Monumental stone staircase & wrought-iron balustrade",
        es: "Escalera monumental de piedra y forja artística"
      }
    },
    {
      src: "/images/tourny/building/staircase-aerial.png",
      tag: { fr: "Vue Plongeante", en: "Aerial View", es: "Vista Aérea" },
      label: {
        fr: "Vue plongeante sur la cage d'escalier et les suspensions design",
        en: "Aerial stairwell view with sculptural copper lighting",
        es: "Vista aérea de la escalera y luminarias escultóricas"
      }
    },
    {
      src: "/images/tourny/building/staircase-landing.png",
      tag: { fr: "Paliers & Moulures", en: "Upper Landings", es: "Rellanos" },
      label: {
        fr: "Palier d'étage et moulures historiques préservées",
        en: "Upper landing with preserved 19th-century wall panelling",
        es: "Rellano superior con molduras históricas preservadas"
      }
    },
    {
      src: "/images/tourny/building/entry-welcome.png",
      tag: { fr: "Hall d'Accueil", en: "Entrance Lobby", es: "Vestíbulo" },
      label: {
        fr: "Hall d'entrée & espace d'accueil dès l'arrivée",
        en: "Grand entrance lobby & welcome desk",
        es: "Vestíbulo de entrada y recepción"
      }
    }
  ];

  const facadePhotos: PhotoItem[] = [
    {
      src: "/images/tourny/building/facade-front.png",
      tag: { fr: "Façade Historique", en: "Historic Façade", es: "Fachada Histórica" },
      label: {
        fr: "Façade emblématique en pierre blonde de Bordeaux",
        en: "Iconic Bordeaux limestone exterior façade",
        es: "Emblemática fachada histórica de piedra bordelesa"
      }
    },
    {
      src: "/images/tourny/building/facade-angle.png",
      tag: { fr: "Quartier Tourny", en: "Tourny District", es: "Barrio Tourny" },
      label: {
        fr: "Architecture d'angle prestigieuse au cœur du quartier Tourny",
        en: "Prestigious corner architecture in central Bordeaux Tourny",
        es: "Arquitectura de esquina en el corazón de Burdeos Tourny"
      }
    }
  ];

  const openLightbox = (items: PhotoItem[], idx: number) => {
    setLightboxPhotos(items);
    setLightboxIndex(idx);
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
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-calve-charcoal tracking-tight leading-[1.12]">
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
          <span className="text-xs font-medium text-calve-muted shrink-0">
            {language === "fr"
              ? "Cliquez sur une photo pour l'agrandir"
              : language === "es"
                ? "Haga clic en una foto para ampliar"
                : "Click any photo to view full screen"}
          </span>
        </div>

        {/* Balanced 2-Column Architectural Showcase (Strictly Fixed Heights & Clipped Overflow) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT CARD (7 cols): GRAND STAIRCASE & LOBBY */}
          <div className="lg:col-span-7 bg-calve-stone/35 rounded-3xl border border-calve-border p-4 sm:p-5 flex flex-col gap-3.5 overflow-hidden">
            <div
              onClick={() => openLightbox(staircasePhotos, staircaseIdx)}
              className="relative w-full h-[300px] sm:h-[380px] lg:h-[430px] rounded-2xl overflow-hidden bg-stone-900 cursor-pointer group shrink-0"
            >
              <img
                src={staircasePhotos[staircaseIdx].src}
                alt={staircasePhotos[staircaseIdx].label[language]}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/15 pointer-events-none" />

              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10 pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-calve-charcoal shadow-xs">
                  {staircasePhotos[staircaseIdx].tag[language]}
                </span>
                <span className="w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-xs">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-end justify-between gap-3 pointer-events-none">
                <p className="text-white text-xs sm:text-sm font-medium leading-snug drop-shadow-md">
                  {staircasePhotos[staircaseIdx].label[language]}
                </p>
                <span className="text-[11px] font-mono text-white/80 shrink-0 bg-black/45 px-2 py-0.5 rounded-full">
                  0{staircaseIdx + 1} / 0{staircasePhotos.length}
                </span>
              </div>
            </div>

            {/* Uniform Fixed-Height Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2.5 shrink-0">
              {staircasePhotos.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setStaircaseIdx(idx)}
                  aria-label={item.label[language]}
                  className={`relative h-20 sm:h-24 w-full rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    staircaseIdx === idx
                      ? "border-calve-slate ring-2 ring-calve-slate/25"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.label[language]}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-2 py-1 text-left">
                    <span className="block text-[10px] font-semibold text-white truncate">
                      {item.tag[language]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT CARD (5 cols): EXTERIOR FAÇADE */}
          <div className="lg:col-span-5 bg-calve-stone/35 rounded-3xl border border-calve-border p-4 sm:p-5 flex flex-col gap-3.5 overflow-hidden">
            <div
              onClick={() => openLightbox(facadePhotos, facadeIdx)}
              className="relative w-full h-[300px] sm:h-[380px] lg:h-[430px] rounded-2xl overflow-hidden bg-stone-900 cursor-pointer group shrink-0"
            >
              <img
                src={facadePhotos[facadeIdx].src}
                alt={facadePhotos[facadeIdx].label[language]}
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/15 pointer-events-none" />

              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10 pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-calve-charcoal shadow-xs">
                  {facadePhotos[facadeIdx].tag[language]}
                </span>
                <span className="w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-xs">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-end justify-between gap-3 pointer-events-none">
                <p className="text-white text-xs sm:text-sm font-medium leading-snug drop-shadow-md">
                  {facadePhotos[facadeIdx].label[language]}
                </p>
                <span className="text-[11px] font-mono text-white/80 shrink-0 bg-black/45 px-2 py-0.5 rounded-full">
                  0{facadeIdx + 1} / 0{facadePhotos.length}
                </span>
              </div>
            </div>

            {/* Matching Fixed-Height Thumbnail Strip */}
            <div className="grid grid-cols-2 gap-2.5 shrink-0">
              {facadePhotos.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setFacadeIdx(idx)}
                  aria-label={item.label[language]}
                  className={`relative h-20 sm:h-24 w-full rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    facadeIdx === idx
                      ? "border-calve-slate ring-2 ring-calve-slate/25"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.label[language]}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-2.5 py-1 text-left">
                    <span className="block text-[10px] font-semibold text-white truncate">
                      {item.tag[language]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxPhotos && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxPhotos(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-black rounded-3xl overflow-hidden border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhotos(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((i) => (i > 0 ? i - 1 : lightboxPhotos.length - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((i) => (i < lightboxPhotos.length - 1 ? i + 1 : 0))}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="flex items-center justify-center p-3 max-h-[82vh]">
              <img
                src={lightboxPhotos[lightboxIndex].src}
                alt={lightboxPhotos[lightboxIndex].label[language]}
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-2xl"
              />
            </div>
            <div className="px-6 py-3 bg-black/85 border-t border-white/10 flex items-center justify-between text-xs text-white">
              <span className="font-semibold">{lightboxPhotos[lightboxIndex].label[language]}</span>
              <span className="font-mono text-white/60">
                {String(lightboxIndex + 1).padStart(2, "0")} / {String(lightboxPhotos.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
