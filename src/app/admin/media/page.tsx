"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import AdminLayout from "@/components/admin/AdminLayout";
import { useLanguage } from "@/lib/languageContext";
import type { DynamicMediaAsset } from "@/app/api/admin/media/route";
import {
  Eye,
  ExternalLink,
  Copy,
  Check,
  X,
  RefreshCw
} from "lucide-react";

export default function MediaLibraryPage() {
  const { isEnglish, t } = useLanguage();
  const [assets, setAssets] = useState<DynamicMediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "spaces" | "hero" | "shared" | "brand">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<DynamicMediaAsset | null>(null);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/media", { cache: "no-store" });
      const data = await res.json();
      if (data.success && Array.isArray(data.assets)) {
        setAssets(data.assets);
      }
    } catch (err) {
      console.error("Error fetching media library:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const counts = useMemo(() => {
    return {
      all: assets.length,
      spaces: assets.filter((a) => a.category === "spaces").length,
      hero: assets.filter((a) => a.category === "hero").length,
      shared: assets.filter((a) => a.category === "shared").length,
      brand: assets.filter((a) => a.category === "brand").length
    };
  }, [assets]);

  const filtered = useMemo(() => {
    return assets.filter((a) => {
      if (filter !== "all" && a.category !== filter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase().trim();
        return (
          a.name.toLowerCase().includes(q) ||
          a.alt.toLowerCase().includes(q) ||
          a.folder.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [assets, filter, searchQuery]);

  const handleCopy = (path: string) => {
    navigator.clipboard.writeText(path);
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(null), 2500);
  };

  return (
    <AdminLayout
      title={t("media.title")}
      subtitle={t("media.subtitle")}
      onSearch={setSearchQuery}
      onRefresh={fetchMedia}
      headerAction={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchMedia}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-calve-border hover:border-calve-slate text-xs font-semibold text-calve-charcoal shadow-2xs transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-calve-slate ${loading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">{isEnglish ? "Scan Folder" : "Actualiser"}</span>
          </button>
          <a
            href="/#espaces"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-calve-border hover:border-calve-slate text-xs font-semibold text-calve-charcoal shadow-2xs transition-colors"
          >
            <span>{isEnglish ? "View Live Site" : "Voir le site"}</span>
            <ExternalLink className="w-3.5 h-3.5 text-calve-muted" />
          </a>
        </div>
      }
    >
      {/* Filters Bar with Live Counts */}
      <div className="flex items-center justify-between gap-4 flex-wrap p-4 rounded-2xl bg-white border border-calve-border/80 shadow-2xs">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-calve-muted mr-1">{t("media.filter_cat")}</span>
          {[
            { id: "all", label: t("media.tab.all"), count: counts.all },
            { id: "spaces", label: t("media.tab.spaces"), count: counts.spaces },
            { id: "hero", label: isEnglish ? "Building & Architecture" : "Immeuble & Façades", count: counts.hero },
            { id: "shared", label: isEnglish ? "Shared Amenities" : "Espaces Partagés", count: counts.shared },
            { id: "brand", label: isEnglish ? "Brand & Logo" : "Identité & Logo", count: counts.brand }
          ].map((tab) => {
            const isActive = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? "bg-calve-slate text-white shadow-2xs font-bold"
                    : "bg-slate-100 text-calve-muted hover:text-calve-charcoal hover:bg-slate-200/80"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-200 text-calve-muted"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-xs font-medium text-calve-muted">
          {filtered.length} {isEnglish ? "live assets on disk" : "médias en ligne"}
        </div>
      </div>

      {/* Grid of Live Assets */}
      {loading && assets.length === 0 ? (
        <div className="p-12 text-center text-sm text-calve-muted">
          <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-calve-slate" />
          <span>{isEnglish ? "Scanning live media library..." : "Analyse de la médiathèque..."}</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((asset, i) => (
            <div
              key={asset.path}
              onClick={() => setSelectedAsset(asset)}
              className="group rounded-2xl bg-white border border-calve-border/80 overflow-hidden shadow-2xs hover:shadow-md hover:border-calve-slate/50 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={asset.path}
                  alt={asset.alt}
                  fill
                  priority={i < 4}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="p-2 rounded-full bg-white/90 text-calve-charcoal shadow-sm">
                    <Eye className="w-4 h-4" />
                  </span>
                </div>
                <div className="absolute top-2 left-2">
                  <span className="px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-md text-[9px] font-bold uppercase tracking-wider text-calve-charcoal shadow-2xs">
                    {asset.folder}
                  </span>
                </div>
              </div>
              <div className="p-3.5 space-y-1">
                <div className="font-bold text-xs text-calve-charcoal truncate" title={asset.alt}>
                  {asset.name}
                </div>
                <div className="flex items-center justify-between text-[11px] text-calve-muted">
                  <span>{asset.dims}</span>
                  <span className="font-mono">{asset.size}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Preview */}
      {selectedAsset && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedAsset(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/20 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-stone-900">
              <Image
                src={selectedAsset.path}
                alt={selectedAsset.alt}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 700px"
              />
              <button
                onClick={() => setSelectedAsset(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-extrabold text-calve-charcoal">
                    {selectedAsset.name}
                  </h3>
                  <p className="text-xs text-calve-muted mt-0.5">{selectedAsset.alt}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-calve-cream text-calve-charcoal text-xs font-bold uppercase tracking-wider border border-calve-border">
                  {selectedAsset.folder}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-calve-stone/30 border border-calve-border/70 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-calve-muted uppercase block">
                    {isEnglish ? "Resolution" : "Dimensions"}
                  </span>
                  <span className="font-bold text-calve-charcoal">{selectedAsset.dims}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-calve-muted uppercase block">
                    {isEnglish ? "File Size" : "Taille Fichier"}
                  </span>
                  <span className="font-bold text-calve-charcoal">{selectedAsset.size}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-calve-muted uppercase block">
                    {isEnglish ? "Format" : "Format"}
                  </span>
                  <span className="font-bold text-calve-charcoal">{selectedAsset.format}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => handleCopy(selectedAsset.path)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-calve-slate hover:bg-calve-slate-dark text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedPath === selectedAsset.path ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>{isEnglish ? "Path Copied!" : "Lien Copié !"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{isEnglish ? "Copy Image Path" : "Copier le Chemin d'Accès"}</span>
                    </>
                  )}
                </button>

                <a
                  href={selectedAsset.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-xl bg-white border border-calve-border hover:border-calve-slate text-calve-charcoal text-xs font-bold transition-all shadow-2xs flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4 text-calve-slate" />
                  <span>{isEnglish ? "Open Full Res" : "Plein Format"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
