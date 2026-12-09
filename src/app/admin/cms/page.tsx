"use client";

import React, { useState, useEffect } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { useLanguage } from "@/lib/languageContext";
import {
  FileEdit,
  Eye,
  CheckCircle2,
  LayoutTemplate,
  Save,
  ExternalLink,
  Layers,
  ArrowRight,
  RefreshCw,
  Database
} from "lucide-react";

export default function CMSPage() {
  const { language, t, isEnglish } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [syncedWithOvh, setSyncedWithOvh] = useState(false);

  const [heroBadge, setHeroBadge] = useState("Coworking & Bureaux Privatifs · Bordeaux Tourny");
  const [heroBadgeEn, setHeroBadgeEn] = useState("High-end Coworking & Private Offices · Bordeaux Tourny");
  const [heroDesc, setHeroDesc] = useState(
    "Un sublime bâtiment du XVIIIe siècle de 900 m² composé de 15 bureaux privatifs, 2 open spaces, 4 salles de réunion, 3 cuisines et salle de sport."
  );
  const [heroDescEn, setHeroDescEn] = useState(
    "A magnificent 18th-century, 900 sqm building featuring 15 private offices, 2 open spaces, 4 meeting rooms, 3 kitchens, and a private gym."
  );
  const [office17Price, setOffice17Price] = useState("Sur devis");
  const [office25Price, setOffice25Price] = useState("À partir de 35€ HT/h · 120€–380€");
  const [openSpacePrice, setOpenSpacePrice] = useState("250€ HT/mois · Pass 10€ / 20€ / 180€");
  const [spaceSummary, setSpaceSummary] = useState<{
    totalSpaces: number;
    privateOffices: number;
    openDesks: number;
    meetingRooms: number;
  } | null>(null);

  const fetchCmsContent = async () => {
    try {
      setLoading(true);
      const [cmsRes, spacesRes] = await Promise.all([
        fetch("/api/admin/settings?key=cms_content", { cache: "no-store" }).then((r) => r.json()).catch(() => null),
        fetch("/api/admin/spaces", { cache: "no-store" }).then((r) => r.json()).catch(() => null)
      ]);
      if (cmsRes?.success && cmsRes.value) {
        if (cmsRes.value.heroBadge) setHeroBadge(cmsRes.value.heroBadge);
        if (cmsRes.value.heroBadge_en) setHeroBadgeEn(cmsRes.value.heroBadge_en);
        if (cmsRes.value.heroDesc) setHeroDesc(cmsRes.value.heroDesc);
        if (cmsRes.value.heroDesc_en) setHeroDescEn(cmsRes.value.heroDesc_en);
        if (cmsRes.value.office17Price) setOffice17Price(cmsRes.value.office17Price);
        if (cmsRes.value.office25Price) setOffice25Price(cmsRes.value.office25Price);
        if (cmsRes.value.openSpacePrice) setOpenSpacePrice(cmsRes.value.openSpacePrice);
        if (cmsRes.source === "ovh_mysql") setSyncedWithOvh(true);
      }
      if (spacesRes?.success && Array.isArray(spacesRes.spaces)) {
        setSpaceSummary({
          totalSpaces: spacesRes.spaces.length,
          privateOffices: spacesRes.metrics?.totalPrivateOffices ?? spacesRes.spaces.filter((s: any) => s.category === "private").length,
          openDesks: spacesRes.metrics?.totalDesks ?? 30,
          meetingRooms: spacesRes.metrics?.totalMeetingRooms ?? spacesRes.spaces.filter((s: any) => s.category === "meeting").length
        });
      }
    } catch (err) {
      console.error("Error loading CMS settings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCmsContent();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: "cms_content",
          value: {
            heroBadge,
            heroBadge_en: heroBadgeEn,
            heroDesc,
            heroDesc_en: heroDescEn,
            office17Price,
            office25Price,
            openSpacePrice
          }
        })
      });
      const data = await res.json();
      if (data.success) {
        setSaved(true);
        setSyncedWithOvh(Boolean(data.syncedWithOvh));
        setTimeout(() => setSaved(false), 4000);
      }
    } catch (err) {
      console.error("Error saving CMS content:", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title={isEnglish ? "Content & Space Editor (CMS)" : "Éditeur de Contenu & Espaces (CMS)"}
      subtitle={
        isEnglish
          ? "Edit key hero copy, online pricing, and urgency tags displayed on the Maison Tourny website."
          : "Modifiez les textes clés du hero, les tarifs en ligne et les informations de disponibilité affichés sur le site Maison Tourny."
      }
      headerAction={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchCmsContent}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-calve-border hover:border-calve-slate text-xs font-semibold text-calve-charcoal transition-all shadow-2xs cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-calve-slate ${loading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">{isEnglish ? "Refresh" : "Actualiser"}</span>
          </button>
          <a
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-calve-border hover:border-calve-slate text-xs font-semibold text-calve-charcoal transition-all shadow-2xs"
          >
            <Eye className="w-3.5 h-3.5 text-calve-slate" />
            <span>{isEnglish ? "Live Preview" : "Aperçu Direct"}</span>
            <ExternalLink className="w-3 h-3 text-calve-muted" />
          </a>
        </div>
      }
    >
      <form onSubmit={handleSave} className="space-y-6">
        {saved && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center justify-between gap-2 animate-in fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {isEnglish
                  ? "CMS modifications successfully saved to MySQL database."
                  : "Modifications CMS enregistrées avec succès dans la base de données MySQL."}
              </span>
            </div>
            {syncedWithOvh && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-200/60 text-emerald-900 text-[10px] font-bold flex items-center gap-1">
                <Database className="w-3 h-3" />
                <span>OVH MySQL Live Synced</span>
              </span>
            )}
          </div>
        )}

        {/* 1. Hero Content Block */}
        <div className="p-6 rounded-3xl bg-white border border-calve-border/80 shadow-2xs space-y-4">
          <div className="flex items-center gap-2 border-b border-calve-border/60 pb-3">
            <LayoutTemplate className="w-4 h-4 text-calve-slate" />
            <h3 className="font-extrabold text-sm text-calve-charcoal">
              {isEnglish ? "Hero Section (Homepage Header)" : "Section Hero (En-tête de page)"}
            </h3>
          </div>

          <div className="space-y-3">
            <div>
<label htmlFor="cms-heroBadge" className="block text-[11px] font-bold uppercase tracking-wider text-calve-slate mb-1">
                {isEnglish ? "TOP HERO BADGE" : "BADGE SUPÉRIEUR DU HERO"}
              </label>
              <input
                id="cms-heroBadge"
                name="heroBadge"
                type="text"
                value={isEnglish ? heroBadgeEn : heroBadge}
                onChange={(e) => (isEnglish ? setHeroBadgeEn(e.target.value) : setHeroBadge(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-calve-border text-xs focus:border-calve-slate font-medium"
              />
            </div>

            <div>
<label htmlFor="cms-heroDesc" className="block text-[11px] font-bold uppercase tracking-wider text-calve-slate mb-1">
                {isEnglish ? "CATCHPHRASE DESCRIPTION (UNDER MAISON TOURNY WORDMARK)" : "DESCRIPTION D'ACCROCHE (SOUS LE MOT-SYMBOLE MAISON TOURNY)"}
              </label>
              <textarea
                id="cms-heroDesc"
                name="heroDesc"
                rows={2}
                value={isEnglish ? heroDescEn : heroDesc}
                onChange={(e) => (isEnglish ? setHeroDescEn(e.target.value) : setHeroDesc(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-calve-border text-xs focus:border-calve-slate font-medium"
              />
            </div>
          </div>
        </div>

        {/* 2. Space Pricing & Live Inventory Block */}
        <div className="p-6 rounded-3xl bg-white border border-calve-border/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-calve-border/60 pb-3 flex-wrap">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-calve-slate" />
              <h3 className="font-extrabold text-sm text-calve-charcoal">
                {isEnglish ? "Official Space Pricing & Live Inventory" : "Tarifs Officiels & Inventaire en Direct"}
              </h3>
            </div>
            {spaceSummary && (
              <a
                href="/admin/spaces"
                className="text-[11px] font-bold text-calve-slate hover:underline flex items-center gap-1"
              >
                <span>
                  {isEnglish
                    ? `${spaceSummary.totalSpaces} active spaces (${spaceSummary.privateOffices} private · ${spaceSummary.openDesks} desks · ${spaceSummary.meetingRooms} meeting)`
                    : `${spaceSummary.totalSpaces} espaces actifs (${spaceSummary.privateOffices} privatifs · ${spaceSummary.openDesks} postes · ${spaceSummary.meetingRooms} réunions)`}
                </span>
                <ArrowRight className="w-3 h-3" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="cms-office17Price" className="block text-[11px] font-bold uppercase tracking-wider text-calve-slate mb-1">
                {isEnglish ? "PRIVATE OFFICES (ALL SUITES)" : "BUREAUX PRIVATIFS (TOUTES SUITES)"}
              </label>
              <input
                id="cms-office17Price"
                name="office17Price"
                type="text"
                value={isEnglish && office17Price === "Sur devis" ? "On Request" : office17Price}
                onChange={(e) => setOffice17Price(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-calve-border text-xs font-bold text-calve-charcoal"
              />
              <span className="text-[10px] text-calve-muted mt-1 block">
                {isEnglish ? "Tailored pricing on request · Private tour" : "Tarification sur devis · Visite privée"}
              </span>
            </div>

            <div>
              <label htmlFor="cms-office25Price" className="block text-[11px] font-bold uppercase tracking-wider text-calve-slate mb-1">
                {isEnglish ? "MEETING ROOMS (4 SUITES)" : "SALLES DE RÉUNION (4 SALLES)"}
              </label>
              <input
                id="cms-office25Price"
                name="office25Price"
                type="text"
                value={isEnglish && office25Price.includes("35€") ? "From €35 excl. VAT/hr · €120–€380" : office25Price}
                onChange={(e) => setOffice25Price(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-calve-border text-xs font-bold text-calve-charcoal"
              />
              <span className="text-[10px] text-calve-muted mt-1 block">
                {isEnglish ? "From €35/hr · €120–€220 ½-day · €200–€380 day" : "Dès 35€/h · 120€–220€ ½j · 200€–380€ jour"}
              </span>
            </div>

            <div>
              <label htmlFor="cms-openSpacePrice" className="block text-[11px] font-bold uppercase tracking-wider text-calve-slate mb-1">
                {isEnglish ? "OPEN SPACE (30 DESKS)" : "OPEN SPACE (30 POSTES)"}
              </label>
              <input
                id="cms-openSpacePrice"
                name="openSpacePrice"
                type="text"
                value={isEnglish && openSpacePrice === "250€ HT/mois · Pass 10€ / 20€ / 180€" ? "€250 excl. VAT/mo · €10 / €20 / €180 pass" : openSpacePrice}
                onChange={(e) => setOpenSpacePrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-calve-border text-xs font-bold text-calve-charcoal"
              />
              <span className="text-[10px] text-calve-muted mt-1 block">
                {isEnglish ? "€250/mo · €10 ½-day · €20 day · €180 (10 days)" : "250€/mois · 10€ ½j · 20€ jour · 180€ (10j)"}
              </span>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-calve-slate hover:bg-calve-slate-dark text-white text-xs font-bold uppercase tracking-wider shadow-xs hover:shadow-sm cursor-pointer transition-all disabled:opacity-50"
          >
            <Save className={`w-4 h-4 ${saving ? "animate-spin" : ""}`} />
            <span>
              {saving
                ? isEnglish
                  ? "Saving..."
                  : "Enregistrement..."
                : isEnglish
                ? "SAVE CMS CHANGES"
                : "ENREGISTRER LE CMS"}
            </span>
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
