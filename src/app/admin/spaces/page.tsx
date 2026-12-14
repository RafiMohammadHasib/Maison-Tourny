"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import { useLanguage } from "@/lib/languageContext";
import { SpaceInventoryRecord } from "@/lib/inventorySync";
import {
  Building2,
  Users,
  CheckCircle2,
  Clock,
  Car,
  Wifi,
  Coffee,
  Edit,
  Eye,
  ArrowUpRight,
  RefreshCw,
  Calendar,
  Mail,
  Phone,
  ShieldCheck,
  UserCheck,
  Trash2,
  Plus,
  X,
  Save,
  Upload,
  Images,
  Check,
  ImageIcon,
  Globe
} from "lucide-react";

const PHOTO_LIBRARY = [
  {
    url: "/images/tourny/private-offices/office-1.png",
    label: "Bureau Privatif - Rivière Sans Retour",
    enLabel: "Private Office - Rivière Sans Retour"
  },
  {
    url: "/images/tourny/private-offices/office-2.png",
    label: "Bureau Privatif - El Dorado",
    enLabel: "Private Office - El Dorado"
  },
  {
    url: "/images/tourny/private-offices/office-3.png",
    label: "Bureau Privatif - Citizen Kane",
    enLabel: "Private Office - Citizen Kane"
  },
  {
    url: "/images/tourny/private-offices/office-5.png",
    label: "Bureau Privatif - La Panthère Rose",
    enLabel: "Private Office - La Panthère Rose"
  },
  {
    url: "/images/tourny/private-offices/office-casablanca.jpg",
    label: "Bureau Privatif - Casablanca (10 postes)",
    enLabel: "Private Office - Casablanca (10 desks)"
  },
  {
    url: "/images/tourny/private-offices/office-fenetre-sur-cour.png",
    label: "Bureau Privatif - Fenêtre sur Cour (4 postes)",
    enLabel: "Private Office - Fenêtre sur Cour (4 desks)"
  },
  {
    url: "/images/tourny/private-offices/office-le-guepard.jpg",
    label: "Bureau Privatif - Le Guépard (6 postes)",
    enLabel: "Private Office - Le Guépard (6 desks)"
  },
  {
    url: "/images/tourny/private-offices/office-un-singe-en-hiver.png",
    label: "Bureau Privatif - Un singe en hiver (4 postes)",
    enLabel: "Private Office - Un singe en hiver (4 desks)"
  },
  {
    url: "/images/tourny/open-spaces/open-space-1.png",
    label: "Open Space — Abonnement (250€ HT/mois)",
    enLabel: "Open Space — Monthly Desk (€250/mo)"
  },
  {
    url: "/images/tourny/open-spaces/open-space-2.png",
    label: "Open Space — Pass 10€ / 20€ / 180€",
    enLabel: "Open Space — €10 / €20 / €180 Pass"
  },
  {
    url: "/images/tourny/meeting-rooms/meeting-room-small-1.png",
    label: "Salle de réunion - Le Lauréat (45€/h)",
    enLabel: "Meeting Room - Le Lauréat (€45/hr)"
  },
  {
    url: "/images/tourny/meeting-rooms/meeting-room-small-2.png",
    label: "Salle de réunion - Conquête (35€/h)",
    enLabel: "Meeting Room - Conquête (€35/hr)"
  },
  {
    url: "/images/tourny/meeting-rooms/meeting-room-large.png",
    label: "Salle de réunion - Colère (50€/h)",
    enLabel: "Meeting Room - Colère (€50/hr)"
  },
  {
    url: "/images/tourny/shared/chill-lounge-1.png",
    label: "Salle de réunion - Diamants (70€/h)",
    enLabel: "Meeting Room - Diamants (€70/hr)"
  },
  {
    url: "/images/tourny/shared/kitchen-1.png",
    label: "Cuisines Équipées & Bars à Café",
    enLabel: "Equipped Kitchens & Coffee Bars"
  },
  {
    url: "/images/tourny/shared/gym-sport.png",
    label: "Salle de Sport Privée",
    enLabel: "On-Site Gym & Fitness Room"
  },
  {
    url: "/images/tourny/building/facade-front.png",
    label: "Façade Extérieure Maison Tourny",
    enLabel: "Exterior Facade Maison Tourny"
  },
  {
    url: "/images/tourny/building/staircase-grand.png",
    label: "Grand Escalier Historique",
    enLabel: "Grand Historic Staircase"
  }
];

export default function SpacesInventoryPage() {
  const { language, t, isEnglish } = useLanguage();
  const [spaces, setSpaces] = useState<SpaceInventoryRecord[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [dataSource, setDataSource] = useState<string>("local_cache");
  const [categoryFilter, setCategoryFilter] = useState<"all" | "private" | "open" | "meeting" | "shared">("all");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Edit space modal state
  const [editingSpace, setEditingSpace] = useState<SpaceInventoryRecord | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [photoMessage, setPhotoMessage] = useState<string | null>(null);
  const editFileInputRef = useRef<HTMLInputElement | null>(null);
  const createFileInputRef = useRef<HTMLInputElement | null>(null);

  const [editForm, setEditForm] = useState({
    name: "",
    name_fr: "",
    name_en: "",
    name_es: "",
    category: "private" as "private" | "open" | "meeting" | "shared" | "parking",
    area: "",
    area_fr: "",
    area_en: "",
    area_es: "",
    capacity: "",
    capacity_fr: "",
    capacity_en: "",
    capacity_es: "",
    price: "",
    period: "par mois",
    period_fr: "par mois",
    period_en: "per month",
    period_es: "al mes",
    status: "available" as "available" | "limited" | "occupied",
    statusText: "",
    statusText_fr: "",
    statusText_en: "",
    statusText_es: "",
    image: ""
  });

  // Create space modal state
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createShowGallery, setCreateShowGallery] = useState(false);
  const [createForm, setCreateForm] = useState({
    id: "",
    name: "",
    name_fr: "",
    name_en: "",
    name_es: "",
    category: "private" as "private" | "open" | "meeting" | "shared" | "parking",
    area: "",
    area_fr: "",
    area_en: "",
    area_es: "",
    capacity: "",
    capacity_fr: "",
    capacity_en: "",
    capacity_es: "",
    price: "",
    period: "par mois",
    period_fr: "par mois",
    period_en: "per month",
    period_es: "al mes",
    status: "available" as "available" | "limited" | "occupied",
    statusText: "Disponible immédiatement",
    statusText_fr: "Disponible immédiatement",
    statusText_en: "Immediately available",
    statusText_es: "Disponible de inmediato",
    image: "/images/tourny/private-offices/office-1.png"
  });

  // Localized getters for spaces listing
  const getSpaceName = (space: SpaceInventoryRecord) => {
    if (language === "en") return space.name_en || space.name;
    if (language === "es") return space.name_es || space.name;
    return space.name_fr || space.name;
  };

  const getSpaceCapacity = (space: SpaceInventoryRecord) => {
    if (language === "en") return space.capacity_en || space.capacity;
    if (language === "es") return space.capacity_es || space.capacity;
    return space.capacity_fr || space.capacity;
  };

  const getSpacePrice = (space: SpaceInventoryRecord) => {
    if (language === "en") {
      const amt = space.price_en || space.price;
      const tax = space.tax_en;
      return tax && !amt.toLowerCase().includes("vat") ? `${amt} ${tax}` : amt;
    }
    if (language === "es") {
      const amt = space.price_es || space.price;
      const tax = space.tax_es;
      return tax && !amt.toLowerCase().includes("iva") ? `${amt} ${tax}` : amt;
    }
    const amt = space.price_fr || space.price;
    const tax = space.tax_fr ?? space.tax;
    return tax && !amt.toLowerCase().includes("ht") && !amt.toLowerCase().includes("devis") && !amt.toLowerCase().includes("inclus") && !amt.toLowerCase().includes("tydeck")
      ? `${amt} ${tax}`
      : amt;
  };

  const getSpaceFeatures = (space: SpaceInventoryRecord): string[] => {
    if (language === "en" && space.features_en?.length) return space.features_en;
    if (language === "es" && space.features_es?.length) return space.features_es;
    if (space.features_fr?.length) return space.features_fr;
    return space.features || [];
  };

  const getSpacePeriod = (space: SpaceInventoryRecord) => {
    if (language === "en") return space.period_en || space.period;
    if (language === "es") return space.period_es || space.period;
    return space.period_fr || space.period;
  };

  const getSpaceArea = (space: SpaceInventoryRecord) => {
    if (language === "en") return space.area_en || space.area;
    if (language === "es") return space.area_es || space.area;
    return space.area_fr || space.area;
  };

  const getSpaceStatusText = (space: SpaceInventoryRecord) => {
    if (language === "en") return space.statusText_en || space.statusText;
    if (language === "es") return space.statusText_es || space.statusText;
    return space.statusText_fr || space.statusText;
  };

  const fetchSpaces = async () => {
    try {
      setRefreshing(true);
      const res = await fetch(`/api/admin/spaces?t=${Date.now()}`, { cache: "no-store" });
      const data = await res.json();
      if (data.success) {
        setSpaces(data.spaces || []);
        setMetrics(data.metrics || null);
        setDataSource(data.source || "local_cache");
      }
    } catch (err) {
      console.error("Error loading spaces:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchSpaces();
  }, []);

  // Quick toggle status and save directly to Database
  const toggleStatus = async (id: string) => {
    const space = spaces.find((s) => s.id === id);
    if (!space) return;

    const nextStatus = space.status === "available" ? "occupied" : "available";
    const nextTextFr =
      nextStatus === "available" ? "Disponible immédiatement" : "Occupé / Réservé manuellement";
    const nextTextEn =
      nextStatus === "available" ? "Available immediately" : "Occupied / Manually reserved";
    const nextTextEs =
      nextStatus === "available" ? "Disponible de inmediato" : "Ocupado / Reservado manualmente";

    const nextText = isEnglish ? nextTextEn : nextTextFr;

    // Optimistic UI update
    setSpaces((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: nextStatus,
              statusText: nextText,
              statusText_fr: nextTextFr,
              statusText_en: nextTextEn,
              statusText_es: nextTextEs
            }
          : s
      )
    );

    try {
      const res = await fetch("/api/admin/spaces", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          status: nextStatus,
          statusText: nextText,
          statusText_fr: nextTextFr,
          statusText_en: nextTextEn,
          statusText_es: nextTextEs
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        alert(data.message || (isEnglish ? "Failed to update space in database." : "Erreur lors de la mise à jour dans la base de données."));
      }
      fetchSpaces();
    } catch (err) {
      console.error("Error toggling space status in DB:", err);
      fetchSpaces();
    }
  };

  // Open Edit Modal with smart locale pre-population
  const openEditModal = (space: SpaceInventoryRecord) => {
    setEditingSpace(space);
    setShowGallery(false);
    setPhotoMessage(null);

    const currentName = getSpaceName(space);
    const currentArea = getSpaceArea(space);
    const currentCapacity = getSpaceCapacity(space);
    const currentPeriod = getSpacePeriod(space);
    const currentStatusText = getSpaceStatusText(space);
    const currentPrice = getSpacePrice(space);

    setEditForm({
      name: currentName || space.name || "",
      name_fr: space.name_fr || space.name || "",
      name_en: space.name_en || currentName || space.name || "",
      name_es: space.name_es || space.name || "",
      category: space.category,
      area: currentArea || space.area || "",
      area_fr: space.area_fr || space.area || "",
      area_en: space.area_en || currentArea || space.area || "",
      area_es: space.area_es || space.area || "",
      capacity: currentCapacity || space.capacity || "",
      capacity_fr: space.capacity_fr || space.capacity || "",
      capacity_en: space.capacity_en || currentCapacity || space.capacity || "",
      capacity_es: space.capacity_es || space.capacity || "",
      price: currentPrice || space.price || "",
      period: currentPeriod || space.period || (isEnglish ? "per month" : "par mois"),
      period_fr: space.period_fr || space.period || "par mois",
      period_en: space.period_en || currentPeriod || "per month",
      period_es: space.period_es || space.period || "al mes",
      status: space.status || "available",
      statusText: currentStatusText || space.statusText || "",
      statusText_fr: space.statusText_fr || space.statusText || "",
      statusText_en: space.statusText_en || currentStatusText || space.statusText || "",
      statusText_es: space.statusText_es || space.statusText || "",
      image: space.image || ""
    });
  };

  // Submit Edit to Database
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSpace) return;

    const cleanPrice = editForm.price.trim();
    const isOnRequest = /devis|request|consultar/i.test(cleanPrice);

    const payload = {
      id: editingSpace.id,
      ...editForm,
      name: editForm.name,
      price: cleanPrice,
      onRequest: isOnRequest,
      period: editForm.period,
      area: editForm.area,
      capacity: editForm.capacity,
      statusText: editForm.statusText,
      ...(language === "en"
        ? {
            name_en: editForm.name,
            price_en: cleanPrice,
            period_en: editForm.period,
            area_en: editForm.area,
            capacity_en: editForm.capacity,
            statusText_en: editForm.statusText
          }
        : language === "es"
        ? {
            name_es: editForm.name,
            price_es: cleanPrice,
            period_es: editForm.period,
            area_es: editForm.area,
            capacity_es: editForm.capacity,
            statusText_es: editForm.statusText
          }
        : {
            name_fr: editForm.name,
            price_fr: cleanPrice,
            period_fr: editForm.period,
            area_fr: editForm.area,
            capacity_fr: editForm.capacity,
            statusText_fr: editForm.statusText
          })
    };

    try {
      const res = await fetch("/api/admin/spaces", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setEditingSpace(null);
        fetchSpaces();
      } else {
        alert(data.message || (isEnglish ? "Failed to save space changes." : "Erreur lors de la sauvegarde."));
      }
    } catch (err) {
      console.error("Error updating space:", err);
      alert(isEnglish ? "Network error while saving space." : "Erreur réseau lors de la sauvegarde.");
    }
  };

  // Delete space from Database
  const handleDeleteSpace = async (id: string, name: string) => {
    const confirmMsg = isEnglish
      ? `Confirm deletion of "${name}" from inventory and database?`
      : `Confirmer la suppression de "${name}" de l'inventaire et de la base de données ?`;
    if (!confirm(confirmMsg)) return;

    setSpaces((prev) => prev.filter((s) => s.id !== id));

    try {
      await fetch(`/api/admin/spaces?id=${encodeURIComponent(id)}`, {
        method: "DELETE"
      });
      fetchSpaces();
    } catch (err) {
      console.error("Error deleting space:", err);
      fetchSpaces();
    }
  };

  // Submit Create new Space to Database
  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createForm.name) return;

    const newId = createForm.id || `space-${Date.now()}`;
    const isEn = language === "en";
    const isEs = language === "es";

    const cleanPrice = createForm.price.trim() || (isEn ? "On Request" : isEs ? "A consultar" : "Sur devis");
    const isOnRequest = /devis|request|consultar/i.test(cleanPrice);

    const newSpacePayload = {
      ...createForm,
      id: newId,
      name: createForm.name,
      name_fr: !isEn && !isEs ? createForm.name : createForm.name_fr || createForm.name,
      name_en: isEn ? createForm.name : createForm.name_en || createForm.name,
      name_es: isEs ? createForm.name : createForm.name_es || createForm.name,
      area: createForm.area,
      area_fr: !isEn && !isEs ? createForm.area : createForm.area_fr || createForm.area,
      area_en: isEn ? createForm.area : createForm.area_en || createForm.area,
      area_es: isEs ? createForm.area : createForm.area_es || createForm.area,
      capacity: createForm.capacity,
      capacity_fr: !isEn && !isEs ? createForm.capacity : createForm.capacity_fr || createForm.capacity,
      capacity_en: isEn ? createForm.capacity : createForm.capacity_en || createForm.capacity,
      capacity_es: isEs ? createForm.capacity : createForm.capacity_es || createForm.capacity,
      price: cleanPrice,
      price_fr: !isEn && !isEs ? cleanPrice : cleanPrice,
      price_en: isEn ? cleanPrice : cleanPrice,
      price_es: isEs ? cleanPrice : cleanPrice,
      onRequest: isOnRequest,
      period: createForm.period || (isEnglish ? "Tailored pricing" : "Tarif personnalisé"),
      period_fr: !isEn && !isEs ? createForm.period || "Tarif personnalisé" : createForm.period_fr || "Tarif personnalisé",
      period_en: isEn ? createForm.period || "Tailored pricing" : createForm.period_en || "Tailored pricing",
      period_es: isEs ? createForm.period || "Tarifa personalizada" : createForm.period_es || "Tarifa personalizada",
      statusText: createForm.statusText || (isEnglish ? "Available for tour" : "Disponible à la visite"),
      statusText_fr: !isEn && !isEs ? createForm.statusText || "Disponible à la visite" : createForm.statusText_fr || "Disponible à la visite",
      statusText_en: isEn ? createForm.statusText || "Available for tour" : createForm.statusText_en || "Available for tour",
      statusText_es: isEs ? createForm.statusText || "Disponible para visitar" : createForm.statusText_es || "Disponible para visitar",
      parkingIncluded: false,
      features: [
        "Ameublement haut de gamme",
        "Cuisines, salon chill & salle de sport inclus",
        "Fibre optique ultra haut débit",
        "Accès sécurisé 24h/24 et 7j/7"
      ],
      features_fr: [
        "Ameublement haut de gamme",
        "Cuisines, salon chill & salle de sport inclus",
        "Fibre optique ultra haut débit",
        "Accès sécurisé 24h/24 et 7j/7"
      ],
      features_en: [
        "Turnkey executive furnishings",
        "Full access to kitchens, chill lounge & gym",
        "High-speed dedicated fiber Wi-Fi",
        "24/7 secure keyless access"
      ],
      activeBookings: []
    };

    try {
      const res = await fetch("/api/admin/spaces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSpacePayload)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsCreateOpen(false);
        fetchSpaces();
        setCreateForm({
          id: "",
          name: "",
          name_fr: "",
          name_en: "",
          name_es: "",
          category: "private",
          area: "",
          area_fr: "",
          area_en: "",
          area_es: "",
          capacity: "",
          capacity_fr: "",
          capacity_en: "",
          capacity_es: "",
          price: "",
          period: "par mois",
          period_fr: "par mois",
          period_en: "per month",
          period_es: "al mes",
          status: "available",
          statusText: "Disponible immédiatement",
          statusText_fr: "Disponible immédiatement",
          statusText_en: "Immediately available",
          statusText_es: "Disponible de inmediato",
          image: "/images/tourny/private-offices/office-1.png"
        });
      } else {
        alert(data.message || (isEnglish ? "Failed to create space in database." : "Erreur lors de la création dans la base de données."));
      }
    } catch (err) {
      console.error("Error creating space:", err);
      alert(isEnglish ? "Network error while creating space." : "Erreur réseau lors de la création.");
    }
  };

  return (
    <AdminLayout
      title={isEnglish ? "Spaces & Offices Inventory" : "Inventaire des Espaces & Bureaux"}
      subtitle={
        isEnglish
          ? "Live real-time occupancy, automated booking sync with CRM won deals, and lease tracking."
          : "Disponibilité en temps réel, synchronisation automatique des réservations et suivi des baux."
      }
    >
      {/* Executive Quick Actions & Real-Time Sync Bar */}
      <div className="bg-white border border-calve-border/90 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left Info & Live Sync Status */}
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-calve-stone/80 border border-calve-border/70 flex items-center justify-center text-calve-slate shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-extrabold text-calve-charcoal flex items-center gap-2 flex-wrap">
              <span>
                {isEnglish ? "Dynamic Spaces & Website Sync" : "Inventaire Dynamique & Synchro Site"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {dataSource === "ovh_mysql"
                  ? isEnglish
                    ? "MySQL DB Connected"
                    : "Base MySQL Connectée"
                  : isEnglish
                  ? "Live Synced · DB Ready"
                  : "Synchro Directe · Prêt BDD"}
              </span>
            </div>
            <p className="text-xs text-calve-muted mt-0.5 leading-relaxed">
              {isEnglish
                ? "Changes here update the public website immediately and automatically sync with CRM won deals & your hosting database once connected."
                : "Toute modification met à jour le site public en temps réel et se synchronise avec le CRM ainsi qu'avec votre future base de données."}
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 w-full md:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-calve-stone">
          <button
            onClick={() => setIsCreateOpen(true)}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-calve-slate hover:bg-calve-slate-dark text-xs font-bold text-white transition-all shadow-xs cursor-pointer active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isEnglish ? "New Space" : "Nouvel Espace"}</span>
          </button>
          <button
            onClick={fetchSpaces}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white hover:bg-calve-stone/60 border border-calve-border/80 text-xs font-semibold text-calve-slate transition-all shadow-2xs cursor-pointer disabled:opacity-50 active:scale-95"
            title={isEnglish ? "Refresh database" : "Actualiser la base"}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">{isEnglish ? "Refresh" : "Actualiser"}</span>
          </button>
          <Link
            href="/admin/tenants"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-calve-stone/60 border border-calve-border/80 text-xs font-semibold text-calve-charcoal transition-all shadow-2xs cursor-pointer active:scale-95"
          >
            <span>{isEnglish ? "View Tenants" : "Voir Résidents"}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-calve-muted" />
          </Link>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
        {/* KPI 1: Private Offices */}
        <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-calve-border/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-calve-muted truncate">
              {isEnglish ? "Private Offices" : "Bureaux Privatifs"}
            </span>
            <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Building2 className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-calve-charcoal tracking-tight">
            {metrics?.availablePrivateOffices ?? 0}{" "}
            <span className="text-xs sm:text-sm font-normal text-slate-400">
              / {metrics?.totalPrivateOffices ?? 0} {isEnglish ? "avail" : "dispos"}
            </span>
          </div>
          <p className="text-[11px] text-calve-muted mt-1 truncate">
            {isEnglish ? "Tailored suites · Pricing on request" : "Suites sur mesure · Tarif sur demande"}
          </p>
        </div>

        {/* KPI 2: Open Space Desks */}
        <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-calve-border/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-calve-muted truncate">
              {isEnglish ? "Open Space Desks" : "Postes Open Space"}
            </span>
            <div className="w-6 h-6 rounded-lg bg-slate-100 text-calve-slate flex items-center justify-center shrink-0">
              <Users className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-calve-charcoal tracking-tight">
            {metrics?.occupiedDesks ?? 0}{" "}
            <span className="text-xs sm:text-sm font-normal text-slate-400">
              / {metrics?.totalDesks ?? 30} {isEnglish ? "occupied" : "occupés"}
            </span>
          </div>
          <p className="text-[11px] text-emerald-700 font-medium mt-1 truncate">
            {isEnglish
              ? "€250/mo · €10 ½d · €20 day · €180 (10d)"
              : "250€/mois · 10€ ½j · 20€ jour · 180€ (10j)"}
          </p>
        </div>

        {/* KPI 3: Meeting Rooms */}
        <div className="col-span-2 lg:col-span-1 p-3.5 sm:p-5 rounded-2xl bg-white border border-calve-border/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-1 mb-1">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-calve-muted truncate">
              {isEnglish ? "Meeting Rooms" : "Salles de Réunion"}
            </span>
            <div className="w-6 h-6 rounded-lg bg-slate-100 text-calve-slate flex items-center justify-center shrink-0">
              <Calendar className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl font-black text-calve-charcoal tracking-tight">
            {metrics?.availableMeetingRooms ?? 0}{" "}
            <span className="text-xs sm:text-sm font-normal text-slate-400">
              / {metrics?.totalMeetingRooms ?? 0} {isEnglish ? "avail" : "dispos"}
            </span>
          </div>
          <p className="text-[11px] text-calve-muted mt-1 truncate">
            {isEnglish
              ? "From €35/hr · €120–€220 ½d · €200–€380 day"
              : "Dès 35€/h · 120€–220€ ½j · 200€–380€ jour"}
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {[
          { id: "all", label: isEnglish ? "All Spaces" : "Tous les Espaces", count: spaces.length },
          { id: "private", label: isEnglish ? "Private Offices" : "Bureaux Privatifs", count: spaces.filter((s) => s.category === "private").length },
          { id: "open", label: "Open Space", count: spaces.filter((s) => s.category === "open").length },
          { id: "meeting", label: isEnglish ? "Meeting Rooms" : "Salles de Réunion", count: spaces.filter((s) => s.category === "meeting").length },
          { id: "shared", label: isEnglish ? "Shared Amenities" : "Espaces Partagés", count: spaces.filter((s) => s.category === "shared").length }
        ].map((tab) => {
          const active = categoryFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? "bg-calve-slate text-white shadow-xs"
                  : "bg-white hover:bg-calve-stone/60 text-calve-charcoal/80 border border-calve-border/80"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  active ? "bg-white/20 text-white" : "bg-calve-stone text-calve-muted"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Spaces Grid */}
      {loading ? (
        <div className="p-12 text-center text-sm text-calve-muted">
          <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-calve-slate" />
          <span>
            {isEnglish ? "Loading inventory records..." : "Chargement des espaces en direct..."}
          </span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spaces
            .filter((s) => categoryFilter === "all" || s.category === categoryFilter)
            .map((space, idx) => {
              const isAvailable = space.status === "available";
              const isOccupied = space.status === "occupied";
              const isLimited = space.status === "limited";
              const displayName = getSpaceName(space);
              const displayCapacity = getSpaceCapacity(space);
              const displayPrice = getSpacePrice(space);
              const displayPeriod = getSpacePeriod(space);
              const displayArea = getSpaceArea(space);
              const displayStatusText = getSpaceStatusText(space);
              const displayFeatures = getSpaceFeatures(space);

            return (
              <div
                key={space.id}
                className={`rounded-3xl bg-white border transition-all hover:shadow-md overflow-hidden flex flex-col justify-between ${
                  isOccupied
                    ? "border-red-200 bg-red-50/10"
                    : isLimited
                    ? "border-amber-200"
                    : "border-calve-border/80"
                }`}
              >
                <div>
                  {/* Image header with availability pill */}
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    {space.image ? (
                      <Image
                        src={space.image}
                        alt={displayName}
                        fill
                        priority={idx < 3}
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-400 p-4 text-center">
                        <Building2 className="w-8 h-8 mb-1 text-slate-300" />
                        <span className="text-[11px] font-medium text-slate-400">
                          {isEnglish ? "No image assigned" : "Aucune image"}
                        </span>
                      </div>
                    )}
                    {space.hiddenOnWebsite && (
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-calve-slate/90 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-xs">
                          <span>{isEnglish ? "Hidden on Website" : "Masqué sur le site"}</span>
                        </span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-md shadow-xs ${
                          isAvailable
                            ? "bg-emerald-600/90 text-white"
                            : isOccupied
                            ? "bg-rose-700/90 text-white"
                            : "bg-amber-600/90 text-white"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span>
                          {isAvailable
                            ? isEnglish
                              ? "AVAILABLE"
                              : "DISPONIBLE"
                            : isOccupied
                            ? isEnglish
                              ? "OCCUPIED"
                              : "OCCUPÉ"
                            : isEnglish
                            ? "LIMITED"
                            : "LIMITÉ"}
                        </span>
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-md bg-black/60 text-white backdrop-blur-xs">
                        {space.category === "private"
                          ? isEnglish
                            ? "Private Executive Suite"
                            : "Bureau Privatif"
                          : space.category === "open"
                          ? isEnglish
                            ? "Coworking Space"
                            : "Open Space"
                          : space.category === "meeting"
                          ? isEnglish
                            ? "Meeting Room"
                            : "Salle de Réunion"
                          : space.category === "shared"
                          ? isEnglish
                            ? "Shared Amenities"
                            : "Espaces Partagés"
                          : isEnglish
                          ? "Workspace"
                          : "Espace"}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <div>
                      <h3 className="text-lg font-black text-calve-charcoal tracking-tight">
                        {displayName}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-calve-muted mt-1 flex-wrap">
                        {displayArea && <span>{displayArea}</span>}
                        {displayArea && displayCapacity && <span>•</span>}
                        {displayCapacity && <span>{displayCapacity}</span>}
                      </div>
                    </div>

                    {/* Price Block */}
                    <div className="pt-2 border-t border-slate-100">
                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                        <span className="text-xl font-extrabold text-calve-charcoal whitespace-nowrap tabular-nums">
                          {displayPrice}
                        </span>
                        {(isEnglish ? space.hourlyRate_en : space.hourlyRate_fr) && (
                          <span className="text-[11px] font-bold text-calve-charcoal bg-calve-slate/25 border border-calve-slate/50 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                            {isEnglish ? space.hourlyRate_en : space.hourlyRate_fr}
                          </span>
                        )}
                      </div>
                      {displayPeriod && (
                        <span className="text-xs text-calve-muted block mt-0.5">
                          {displayPeriod}
                        </span>
                      )}
                    </div>

                    {/* Occupant / Status Message */}
                    <div
                      className={`p-3 rounded-xl text-xs font-semibold ${
                        isAvailable
                          ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                          : isOccupied
                          ? "bg-rose-50 text-rose-900 border border-rose-200"
                          : "bg-amber-50 text-amber-900 border border-amber-200"
                      }`}
                    >
                      <span className="block font-bold">
                        {isAvailable
                          ? isEnglish
                            ? "Availability: "
                            : "Disponibilité : "
                          : isOccupied
                          ? isEnglish
                            ? "Occupant / Booking: "
                            : "Réservation : "
                          : isEnglish
                          ? "Limited: "
                          : "Disponibilité limitée : "}
                      </span>
                      <span className="text-[11px] font-normal mt-0.5 block">
                        {space.currentTenant
                          ? `${space.currentTenant.company} (${space.currentTenant.name})`
                          : displayStatusText}
                      </span>
                    </div>

                    {/* Features Checklist */}
                    <ul className="space-y-1.5 text-xs text-calve-charcoal/80">
                      {displayFeatures.slice(0, 4).map((f, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Space Card Bottom Footer Actions */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleStatus(space.id)}
                      className="text-xs font-bold text-calve-slate hover:text-calve-slate-dark hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{isEnglish ? "Toggle status" : "Basculer statut"}</span>
                    </button>
                    <button
                      onClick={() => openEditModal(space)}
                      className="text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer flex items-center gap-1"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>{isEnglish ? "Edit" : "Modifier"}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDeleteSpace(space.id, displayName)}
                      title={isEnglish ? "Delete from database" : "Supprimer de la base de données"}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href="/#espaces"
                      target="_blank"
                      className="text-xs font-semibold text-calve-muted hover:text-calve-charcoal flex items-center gap-1"
                    >
                      <span>{isEnglish ? "View on site" : "Voir"}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 1: EDIT SPACE (WITH PHOTO & MULTI-LANGUAGE TRANSLATION) */}
      {/* ========================================================= */}
      {editingSpace && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-center items-center p-3 sm:p-6 overflow-y-auto animate-in fade-in"
          onClick={() => setEditingSpace(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full flex flex-col max-h-[92vh] overflow-hidden border border-slate-200 shadow-2xl animate-in fade-in zoom-in-95 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header (Pinned) */}
            <div className="flex items-center justify-between p-5 sm:p-6 pb-4 border-b border-slate-100 shrink-0 bg-white z-10">
              <div>
                <h3 className="font-extrabold text-base text-calve-charcoal">
                  {isEnglish ? "Edit Space Details" : "Modifier l'Espace"}
                </h3>
                <p className="text-xs text-calve-muted mt-0.5 font-mono">{editingSpace.id}</p>
              </div>
              <button
                onClick={() => setEditingSpace(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              {/* Modal Body (Scrollable) */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 min-h-0 [scrollbar-width:thin] pr-4 sm:pr-6">
                {/* 1. PHOTO MANAGEMENT SECTION */}
                <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {isEnglish ? "Space Photography" : "Photographie de l'espace"}
                </label>
                {editForm.image && (
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    {isEnglish ? "Photo active" : "Photo active"}
                  </span>
                )}
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                {editForm.image ? (
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-2xs group">
                    <Image
                      src={editForm.image}
                      alt={editForm.name || "Space Photo"}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-between p-3">
                      <div className="flex justify-end">
                        <span className="text-[10px] font-mono text-white/90 bg-black/60 px-2 py-0.5 rounded backdrop-blur-xs max-w-[260px] truncate">
                          {editForm.image}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => editFileInputRef.current?.click()}
                          disabled={uploadingImage}
                          className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-900 text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer backdrop-blur-xs transition-transform active:scale-95"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>
                            {uploadingImage
                              ? isEnglish
                                ? "Uploading..."
                                : "Envoi..."
                              : isEnglish
                              ? "Replace Photo"
                              : "Remplacer"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowGallery(!showGallery)}
                          className="px-3 py-1.5 rounded-lg bg-black/70 hover:bg-black/90 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer backdrop-blur-xs transition-transform active:scale-95"
                        >
                          <Images className="w-3.5 h-3.5" />
                          <span>
                            {showGallery
                              ? isEnglish
                                ? "Hide Gallery"
                                : "Masquer"
                              : isEnglish
                              ? "Gallery"
                              : "Photothèque"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditForm((prev) => ({ ...prev, image: "" }));
                            setPhotoMessage(
                              isEnglish
                                ? "Photo removed. Save changes to confirm."
                                : "Photo supprimée. Enregistrez pour valider."
                            );
                          }}
                          title={isEnglish ? "Delete photo" : "Supprimer la photo"}
                          className="p-1.5 rounded-lg bg-rose-600/90 hover:bg-rose-700 text-white transition-colors cursor-pointer ml-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-32 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center p-4 text-center bg-white space-y-2">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                      <ImageIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-700">
                        {isEnglish ? "No photo assigned" : "Aucune photo assignée"}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {isEnglish
                          ? "Upload a photo from your computer or pick from the official library"
                          : "Téléchargez une photo depuis votre ordinateur ou choisissez dans la photothèque"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => editFileInputRef.current?.click()}
                        disabled={uploadingImage}
                        className="px-3 py-1 rounded-lg bg-calve-slate hover:bg-calve-slate-dark text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingImage
                            ? isEnglish
                              ? "Uploading..."
                              : "Envoi..."
                            : isEnglish
                            ? "Upload Photo"
                            : "Télécharger"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowGallery(!showGallery)}
                        className="px-3 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Images className="w-3.5 h-3.5" />
                        <span>{isEnglish ? "Media Gallery" : "Photothèque"}</span>
                      </button>
                    </div>
                  </div>
                )}

                {photoMessage && (
                  <p className="text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                    {photoMessage}
                  </p>
                )}

                {/* Hidden Native File Input */}
                <input
                  type="file"
                  ref={editFileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    try {
                      setUploadingImage(true);
                      const fd = new FormData();
                      fd.append("file", file);
                      const res = await fetch("/api/admin/spaces/upload", {
                        method: "POST",
                        body: fd
                      });
                      const data = await res.json();
                      if (data.success && data.url) {
                        setEditForm((prev) => ({ ...prev, image: data.url }));
                        setPhotoMessage(
                          isEnglish
                            ? "Photo uploaded successfully! Save changes to persist."
                            : "Photo téléchargée avec succès ! Enregistrez pour valider."
                        );
                      } else {
                        alert(data.message || "Erreur de téléchargement");
                      }
                    } catch (err) {
                      console.error("Upload failed:", err);
                      alert("Erreur lors de l'envoi de l'image.");
                    } finally {
                      setUploadingImage(false);
                      if (e.target) e.target.value = "";
                    }
                  }}
                />

                {/* Gallery Visual Grid */}
                {showGallery && (
                  <div className="pt-2 border-t border-slate-200/80 space-y-2 animate-in fade-in">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-slate-500">
                        {isEnglish
                          ? "Select from Official 4K Spaces Library:"
                          : "Sélectionner depuis la photothèque officielle :"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowGallery(false)}
                        className="text-[10px] text-slate-400 hover:text-slate-600 cursor-pointer font-semibold"
                      >
                        {isEnglish ? "Close" : "Fermer"}
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                      {PHOTO_LIBRARY.map((item, idx) => {
                        const isSelected = editForm.image === item.url;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setEditForm((prev) => ({ ...prev, image: item.url }));
                              setShowGallery(false);
                              setPhotoMessage(
                                isEnglish
                                  ? "Photo updated from gallery. Save changes to persist."
                                  : "Photo mise à jour. Enregistrez pour valider."
                              );
                            }}
                            className={`relative group rounded-xl overflow-hidden border-2 text-left transition-all cursor-pointer ${
                              isSelected
                                ? "border-emerald-600 ring-2 ring-emerald-500/30"
                                : "border-transparent hover:border-calve-slate/50"
                            }`}
                          >
                            <div className="relative h-16 w-full bg-slate-200">
                              <Image src={item.url} alt={item.label} fill className="object-cover" />
                              {isSelected && (
                                <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <div className="p-1 bg-white text-[9px] font-bold text-slate-700 truncate">
                              {isEnglish ? item.enLabel : item.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 2. EDIT FORM FIELDS */}
            <div className="space-y-4">
              {/* Space Name */}
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                  {isEnglish ? "Space Name" : "Nom de l'espace"}
                </label>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-calve-slate/30"
                  placeholder={
                    isEnglish
                      ? "e.g. Open Space — Flexible Nomad Desk"
                      : "Ex : Open Space — Poste Flexible Nomade"
                  }
                />
              </div>

              {/* Rate & Billing Period */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Rate (€ excl. VAT)" : "Tarif (€ HT)"}
                  </label>
                  <input
                    type="text"
                    value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-calve-slate/30"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Billing Period" : "Période de facturation"}
                  </label>
                  <input
                    type="text"
                    value={editForm.period}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, period: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-calve-slate/30"
                    placeholder={
                      isEnglish
                        ? "e.g. full day (€20) / half day (€10)"
                        : "Ex : journée (20€) / demi-journée (10€)"
                    }
                  />
                </div>
              </div>

              {/* Floor Area & Capacity */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Floor Area" : "Superficie"}
                  </label>
                  <input
                    type="text"
                    value={editForm.area}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, area: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-calve-slate/30"
                    placeholder={isEnglish ? "e.g. 21 sqm" : "Ex : 21 m²"}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Capacity" : "Capacité"}
                  </label>
                  <input
                    type="text"
                    value={editForm.capacity}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, capacity: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-calve-slate/30"
                    placeholder={
                      isEnglish ? "e.g. 3 to 4 workstations" : "Ex : 3 à 4 postes de travail"
                    }
                  />
                </div>
              </div>

              {/* Status & Display Badge Text */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Availability Status" : "Statut de Disponibilité"}
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        status: e.target.value as "available" | "limited" | "occupied"
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-calve-slate/30 cursor-pointer"
                  >
                    <option value="available">{isEnglish ? "Available" : "Disponible"}</option>
                    <option value="limited">{isEnglish ? "Limited" : "Limité"}</option>
                    <option value="occupied">{isEnglish ? "Occupied" : "Occupé"}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Display Badge Text" : "Texte affiché sur le badge"}
                  </label>
                  <input
                    type="text"
                    value={editForm.statusText}
                    onChange={(e) => setEditForm((prev) => ({ ...prev, statusText: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-calve-slate/30"
                    placeholder={isEnglish ? "e.g. Available immediately" : "Ex : Disponible immédiatement"}
                  />
                </div>
              </div>

                </div>
              </div>

              {/* Actions Footer (Pinned) */}
              <div className="p-4 sm:p-5 border-t border-slate-100 shrink-0 bg-slate-50/90 flex items-center justify-end gap-3 rounded-b-3xl">
                <button
                  type="button"
                  onClick={() => setEditingSpace(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {isEnglish ? "Cancel" : "Annuler"}
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-calve-slate hover:bg-calve-slate-dark text-white text-xs font-bold shadow-xs cursor-pointer active:scale-95"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isEnglish ? "Save Changes" : "Enregistrer les modifications"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: CREATE NEW SPACE                                 */}
      {/* ========================================================= */}
      {isCreateOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-center items-center p-3 sm:p-6 overflow-y-auto animate-in fade-in"
          onClick={() => setIsCreateOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full flex flex-col max-h-[92vh] overflow-hidden border border-slate-200 shadow-2xl animate-in fade-in zoom-in-95 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 sm:p-6 pb-4 border-b border-slate-100 shrink-0 bg-white z-10">
              <h3 className="font-extrabold text-base text-calve-charcoal">
                {isEnglish ? "Add New Space to Inventory" : "Ajouter un Nouvel Espace"}
              </h3>
              <button
                onClick={() => setIsCreateOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              {/* Modal Body (Scrollable) */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 min-h-0 [scrollbar-width:thin] pr-4 sm:pr-6">
                {/* Create Modal Photo Section */}
                <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase text-slate-500">
                {isEnglish ? "Space Photography" : "Photographie de l'espace"}
              </label>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2.5">
                {createForm.image ? (
                  <div className="relative h-36 w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-200 shadow-2xs">
                    <Image src={createForm.image} alt="New Space" fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-3">
                      <span className="text-[10px] font-mono text-white/90 bg-black/60 px-2 py-0.5 rounded truncate max-w-[200px]">
                        {createForm.image}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => createFileInputRef.current?.click()}
                          className="px-2.5 py-1 rounded-lg bg-white text-slate-900 text-[11px] font-bold shadow-xs cursor-pointer"
                        >
                          {isEnglish ? "Change" : "Changer"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCreateShowGallery(!createShowGallery)}
                          className="px-2.5 py-1 rounded-lg bg-black/70 text-white text-[11px] font-bold shadow-xs cursor-pointer"
                        >
                          {isEnglish ? "Gallery" : "Photothèque"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCreateForm((prev) => ({ ...prev, image: "" }))}
                          className="p-1 rounded-lg bg-rose-600 text-white cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-24 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center gap-3 bg-white p-2">
                    <button
                      type="button"
                      onClick={() => createFileInputRef.current?.click()}
                      className="px-3 py-1.5 rounded-lg bg-calve-slate text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isEnglish ? "Upload Photo" : "Télécharger"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCreateShowGallery(!createShowGallery)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      {isEnglish ? "Pick from Gallery" : "Photothèque"}
                    </button>
                  </div>
                )}

                <input
                  type="file"
                  ref={createFileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    try {
                      const fd = new FormData();
                      fd.append("file", file);
                      const res = await fetch("/api/admin/spaces/upload", {
                        method: "POST",
                        body: fd
                      });
                      const data = await res.json();
                      if (data.success && data.url) {
                        setCreateForm((prev) => ({ ...prev, image: data.url }));
                      }
                    } catch (err) {
                      console.error("Upload failed:", err);
                    }
                  }}
                />

                {createShowGallery && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-200 max-h-40 overflow-y-auto">
                    {PHOTO_LIBRARY.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setCreateForm((prev) => ({ ...prev, image: item.url }));
                          setCreateShowGallery(false);
                        }}
                        className="relative h-14 rounded-lg overflow-hidden border border-slate-200 text-left cursor-pointer hover:ring-2 hover:ring-calve-slate"
                      >
                        <Image src={item.url} alt={item.label} fill className="object-cover" />
                        <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[8px] p-0.5 truncate">
                          {isEnglish ? item.enLabel : item.label}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                  {isEnglish ? "Space Name *" : "Nom de l'espace *"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={
                    isEnglish
                      ? "e.g. Executive Private Suite 20 sqm"
                      : "Ex : Bureau Privatif Standing 20m²"
                  }
                  value={createForm.name}
                  onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Category" : "Catégorie"}
                  </label>
                  <select
                    value={createForm.category}
                    onChange={(e) =>
                      setCreateForm({
                        ...createForm,
                        category: e.target.value as any
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-white"
                  >
                    <option value="private">{isEnglish ? "Private Office" : "Bureau Privatif"}</option>
                    <option value="open">
                      {isEnglish ? "Open Space / Desk" : "Open Space"}
                    </option>
                    <option value="meeting">{isEnglish ? "Meeting Room" : "Salle de Réunion"}</option>
                    <option value="shared">
                      {isEnglish ? "Shared Amenities" : "Espaces Partagés"}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Rate (€ excl. VAT)" : "Tarif (€ HT)"}
                  </label>
                  <input
                    type="text"
                    placeholder={isEnglish ? "On Request (or €200 excl. VAT)" : "Sur devis (ou 200€ HT)"}
                    value={createForm.price}
                    onChange={(e) => setCreateForm({ ...createForm, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Floor Area" : "Superficie"}
                  </label>
                  <input
                    type="text"
                    placeholder={isEnglish ? "20 sqm" : "20 m²"}
                    value={createForm.area}
                    onChange={(e) => setCreateForm({ ...createForm, area: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                    {isEnglish ? "Capacity" : "Capacité"}
                  </label>
                  <input
                    type="text"
                    placeholder={isEnglish ? "4 workstations" : "4 postes de travail"}
                    value={createForm.capacity}
                    onChange={(e) => setCreateForm({ ...createForm, capacity: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900"
                  />
                </div>
              </div>

                </div>
              </div>

              {/* Actions Footer (Pinned) */}
              <div className="p-4 sm:p-5 border-t border-slate-100 shrink-0 bg-slate-50/90 flex items-center justify-end gap-3 rounded-b-3xl">
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {isEnglish ? "Cancel" : "Annuler"}
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isEnglish ? "Create Space" : "Créer dans la Base de Données"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
