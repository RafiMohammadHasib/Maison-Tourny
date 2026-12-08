import { TYDECK_URLS } from "./tydeck";

export interface SpaceItem {
  id: string;
  slug: string;
  name: {
    fr: string;
    en: string;
    es: string;
  };
  category: "private-office" | "open-space" | "meeting-room" | "common-areas";
  area?: {
    fr: string;
    en: string;
    es: string;
  };
  capacity: {
    fr: string;
    en: string;
    es: string;
  };
  pricing: {
    onRequest?: boolean;
    amount: {
      fr: string;
      en: string;
      es: string;
    };
    tax: {
      fr: string;
      en: string;
      es: string;
    };
    period: {
      fr: string;
      en: string;
      es: string;
    };
    note?: {
      fr: string;
      en: string;
      es: string;
    };
  };
  bookingMode: "tour-only" | "tydeck-and-visit";
  tydeckUrl?: string;
  availability: {
    total: number;
    available: number;
    status: {
      fr: string;
      en: string;
      es: string;
    };
    badgeClass: string;
  };
  image: string;
  gallery?: string[];
  features: {
    fr: string[];
    en: string[];
    es: string[];
  };
  highlight: {
    fr: string;
    en: string;
    es: string;
  };
  description: {
    fr: string;
    en: string;
    es: string;
  };
}

export const SPACES: SpaceItem[] = [
  // =========================================================================
  // PRIVATE OFFICES (Pricing strictly on request — no prices shown)
  // =========================================================================
  {
    id: "private-office-1",
    slug: "bureau-privatif-atelier-bleu",
    name: {
      fr: "Bureau Privatif — Suite Bleu Nuit",
      en: "Private Office — Deep Navy Suite",
      es: "Despacho Privado — Suite Azul Noche"
    },
    category: "private-office",
    area: {
      fr: "Sur mesure",
      en: "Tailored suite",
      es: "A medida"
    },
    capacity: {
      fr: "Équipe dédiée (visite sur demande)",
      en: "Dedicated team (tour on request)",
      es: "Equipo dedicado (visita bajo petición)"
    },
    pricing: {
      onRequest: true,
      amount: {
        fr: "Sur devis",
        en: "On Request",
        es: "A consultar"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "Tarif personnalisé selon vos besoins",
        en: "Tailored pricing upon request",
        es: "Tarifa personalizada bajo consulta"
      },
      note: {
        fr: "Visite privée sur rendez-vous",
        en: "Private viewing by appointment",
        es: "Visita privada con cita previa"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "Disponible à la visite",
        en: "Available for tour",
        es: "Disponible para visitar"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/private-offices/office-1.png",
    features: {
      fr: [
        "Grandes fenêtres sur rue & parquet massif d'époque",
        "Accès libre cuisines, espaces chill & salle de sport",
        "Connectique RJ45 intégrée & fibre très haut débit",
        "Accès sécurisé 24h/24 et 7j/7 par badge"
      ],
      en: [
        "Tall heritage windows & authentic solid oak flooring",
        "Full access to kitchens, chill-out lounge & gym",
        "Integrated power & ultra-fast dedicated fiber internet",
        "24/7 secure keyless access"
      ],
      es: [
        "Grandes ventanales y suelo de madera auténtica",
        "Acceso total a cocinas, zona chill y gimnasio",
        "Tomas integradas y fibra de alta velocidad",
        "Acceso seguro 24/7"
      ]
    },
    highlight: {
      fr: "Suite privative baignée de lumière avec moulures d'époque et balcon fer forgé au cœur de Bordeaux.",
      en: "Sunlit private executive suite featuring classic mouldings and wrought-iron balcony views in central Bordeaux.",
      es: "Suite privada luminosa con molduras clásicas y balcón de hierro forjado en el centro de Burdeos."
    },
    description: {
      fr: "Bureau privatif fermé et meublé avec soin, offrant calme, acoustique maîtrisée et accès complet à tous les équipements partagés de l'immeuble.",
      en: "Enclosed furnished private office offering calm acoustics, heritage proportions, and full access to all building amenities.",
      es: "Despacho privado amueblado con acústica cuidada y acceso completo a las zonas comunes del edificio."
    }
  },
  {
    id: "private-office-2",
    slug: "bureau-privatif-lumiere",
    name: {
      fr: "Bureau Privatif — Suite Tourny Lumière",
      en: "Private Office — Tourny Daylight Suite",
      es: "Despacho Privado — Suite Tourny Luz"
    },
    category: "private-office",
    area: {
      fr: "Sur mesure",
      en: "Tailored suite",
      es: "A medida"
    },
    capacity: {
      fr: "4 à 5 postes équipés",
      en: "4 to 5 equipped workstations",
      es: "4 a 5 puestos equipados"
    },
    pricing: {
      onRequest: true,
      amount: {
        fr: "Sur devis",
        en: "On Request",
        es: "A consultar"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "Tarif personnalisé selon vos besoins",
        en: "Tailored pricing upon request",
        es: "Tarifa personalizada bajo consulta"
      },
      note: {
        fr: "Visite privée sur rendez-vous",
        en: "Private viewing by appointment",
        es: "Visita privada con cita previa"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "Disponible à la visite",
        en: "Available for tour",
        es: "Disponible para visitar"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/private-offices/office-2.png",
    features: {
      fr: [
        "Bureaux prêts à l'emploi avec éclairage individuel",
        "Panneau acoustique mural & double vitrage isolant",
        "Accès complet cuisines, espace détente & salle de sport",
        "Fibre optique ultra-rapide & climatisation"
      ],
      en: [
        "Turnkey workstations with individual desk lighting",
        "Wall-mounted acoustic treatment & insulated windows",
        "Full access to kitchens, chill-out lounge & gym",
        "High-speed dedicated fiber & climate control"
      ],
      es: [
        "Puestos listos para trabajar con iluminación individual",
        "Panel acústico y ventanas aislantes",
        "Acceso total a cocinas, salón chill y gimnasio",
        "Fibra óptica de alta velocidad y climatización"
      ]
    },
    highlight: {
      fr: "Aménagement épuré en bleu profond et blanc lumineux donnant sur les façades en pierre de Bordeaux.",
      en: "Clean architectural layout bathed in daylight overlooking classic Bordeaux limestone façades.",
      es: "Distribución limpia llena de luz natural con vistas a la piedra histórica de Burdeos."
    },
    description: {
      fr: "Un cadre de travail concentré pour votre équipe, prêt dès votre arrivée avec l'ensemble des services de l'immeuble inclus.",
      en: "Focused private suite ready for immediate move-in, including full access to Maison Tourny shared amenities.",
      es: "Espacio privado listo para entrar a trabajar con todos los servicios del edificio incluidos."
    }
  },
  {
    id: "private-office-3",
    slug: "bureau-privatif-acoustique",
    name: {
      fr: "Bureau Privatif — Grande Suite Acoustique",
      en: "Private Office — Large Acoustic Suite",
      es: "Despacho Privado — Gran Suite Acústica"
    },
    category: "private-office",
    area: {
      fr: "Grand volume",
      en: "Large suite",
      es: "Gran volumen"
    },
    capacity: {
      fr: "6 à 8 collaborateurs",
      en: "6 to 8 team members",
      es: "6 a 8 personas"
    },
    pricing: {
      onRequest: true,
      amount: {
        fr: "Sur devis",
        en: "On Request",
        es: "A consultar"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "Tarif personnalisé selon vos besoins",
        en: "Tailored pricing upon request",
        es: "Tarifa personalizada bajo consulta"
      },
      note: {
        fr: "Visite privée sur rendez-vous",
        en: "Private viewing by appointment",
        es: "Visita privada con cita previa"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "Disponible à la visite",
        en: "Available for tour",
        es: "Disponible para visitar"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/private-offices/office-3.png",
    features: {
      fr: [
        "Panneaux acoustiques suspendus & parquet en chêne",
        "Double exposition sur l'architecture bordelaise",
        "Rangements privatifs & îlots de travail spacieux",
        "Accès libre cuisines, espace chill & salle de sport"
      ],
      en: [
        "Suspended ceiling acoustic baffles & hardwood floors",
        "Dual tall-window daylight & executive storage cabinets",
        "Spacious collaborative workstation islands",
        "Full access to kitchens, chill-out lounge & gym"
      ],
      es: [
        "Paneles acústicos suspendidos y suelo de roble",
        "Doble ventanal exterior y armarios privados",
        "Amplias mesas de trabajo colaborativo",
        "Acceso total a cocinas, zona chill y gimnasio"
      ]
    },
    highlight: {
      fr: "Spacieuse suite de direction avec traitement acoustique haut de gamme et double fenêtre sur rue.",
      en: "Spacious team office combining classic woodwork, acoustic clouds, and dual heritage windows.",
      es: "Amplia oficina de equipo con tratamiento acústico superior y doble ventanal."
    },
    description: {
      fr: "Idéale pour une équipe en croissance recherchant un espace généreux, silencieux et prestigieux.",
      en: "Designed for growing teams seeking a prestigious, whisper-quiet private floorplate.",
      es: "Ideal para equipos en crecimiento que buscan amplitud, silencio y prestigio."
    }
  },
  {
    id: "private-office-4",
    slug: "bureau-privatif-cheminee",
    name: {
      fr: "Bureau Privatif — Suite Cheminée Marbre",
      en: "Private Office — Marble Fireplace Suite",
      es: "Despacho Privado — Suite Chimenea Mármol"
    },
    category: "private-office",
    area: {
      fr: "Prestige XIXe",
      en: "19th-Century Suite",
      es: "Suite Siglo XIX"
    },
    capacity: {
      fr: "3 à 5 postes de travail",
      en: "3 to 5 workstations",
      es: "3 a 5 puestos"
    },
    pricing: {
      onRequest: true,
      amount: {
        fr: "Sur devis",
        en: "On Request",
        es: "A consultar"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "Tarif personnalisé selon vos besoins",
        en: "Tailored pricing upon request",
        es: "Tarifa personalizada bajo consulta"
      },
      note: {
        fr: "Visite privée sur rendez-vous",
        en: "Private viewing by appointment",
        es: "Visita privada con cita previa"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "Disponible à la visite",
        en: "Available for tour",
        es: "Disponible para visitar"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/private-offices/office-4.png",
    features: {
      fr: [
        "Cheminée d'époque en marbre & boiseries sculptées",
        "Très belle hauteur sous plafond & luminosité exceptionnelle",
        "Accès libre cuisines, espace chill & salle de sport",
        "Fibre optique dédiée & accès 24/7"
      ],
      en: [
        "Authentic marble fireplace & carved historic woodwork",
        "Soaring ceilings & abundant natural daylight",
        "Full access to kitchens, chill-out lounge & gym",
        "Dedicated fiber Wi-Fi & 24/7 secure entry"
      ],
      es: [
        "Chimenea histórica de mármol y carpintería original",
        "Techos altos y abundante luz natural",
        "Acceso total a cocinas, zona chill y gimnasio",
        "Fibra dedicada y acceso 24/7"
      ]
    },
    highlight: {
      fr: "Cachet bordelais authentique avec cheminée en marbre rouge et grands volumes baignés de soleil.",
      en: "Authentic Bordeaux character anchored by a sculpted red marble hearth and sunlit oak parquet.",
      es: "Carácter bordelés auténtico con chimenea de mármol y parqué soleado."
    },
    description: {
      fr: "Une adresse de prestige idéale pour cabinets de conseil, avocats ou directions souhaitant recevoir avec élégance.",
      en: "A distinguished heritage suite tailored for advisory firms, executives, or boutique creative practices.",
      es: "Suite distinguida pensada para despachos profesionales, consultoras o directivos."
    }
  },
  {
    id: "private-office-5",
    slug: "bureau-privatif-atelier-mansarde",
    name: {
      fr: "Bureau Privatif — Suite Mansardée & Salon",
      en: "Private Office — Top-Floor Lounge Suite",
      es: "Despacho Privado — Suite Ático & Lounge"
    },
    category: "private-office",
    area: {
      fr: "Dernier étage",
      en: "Top floor",
      es: "Última planta"
    },
    capacity: {
      fr: "4 à 6 postes + coin salon",
      en: "4 to 6 desks + lounge corner",
      es: "4 a 6 puestos + zona lounge"
    },
    pricing: {
      onRequest: true,
      amount: {
        fr: "Sur devis",
        en: "On Request",
        es: "A consultar"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "Tarif personnalisé selon vos besoins",
        en: "Tailored pricing upon request",
        es: "Tarifa personalizada bajo consulta"
      },
      note: {
        fr: "Visite privée sur rendez-vous",
        en: "Private viewing by appointment",
        es: "Visita privada con cita previa"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "Disponible à la visite",
        en: "Available for tour",
        es: "Disponible para visitar"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/private-offices/office-5.png",
    features: {
      fr: [
        "Lumière zénithale par fenêtres de toit & coin détente intégré",
        "Climatisation réversible & mobilier complet",
        "Accès libre cuisines, espace chill & salle de sport",
        "Calme absolu sous les toits de Bordeaux"
      ],
      en: [
        "Skylit top-floor atmosphere with integrated lounge nook",
        "Air conditioning & ergonomic furniture included",
        "Full access to kitchens, chill-out lounge & gym",
        "Ultra-quiet top-floor privacy in central Bordeaux"
      ],
      es: [
        "Luz cenital con claraboyas y rincón lounge integrado",
        "Climatización y mobiliario ergonómico completo",
        "Acceso total a cocinas, zona chill y gimnasio",
        "Tranquilidad absoluta en la planta superior"
      ]
    },
    highlight: {
      fr: "Espace chaleureux sous les toits alliant postes spacieux, lumière naturelle et canapé détente.",
      en: "Warm top-floor creative suite blending bright skylights with a private relaxation sofa.",
      es: "Acogedora suite en la planta superior con luz cenital y sofá privado."
    },
    description: {
      fr: "D'autres bureaux privatifs seront bientôt ajoutés. Planifiez une visite globale pour découvrir l'ensemble des suites disponibles.",
      en: "More private offices coming soon — book a private building tour to explore all available suites firsthand.",
      es: "Más oficinas privadas disponibles próximamente. Solicite una visita para conocer todo el edificio."
    }
  },

  // =========================================================================
  // OPEN SPACES (30 desks total · Year-round via Website Form, Day passes via Tydeck)
  // =========================================================================
  {
    id: "open-space-monthly",
    slug: "open-space-abonnement-mensuel",
    name: {
      fr: "Open Space — Abonnement à l'Année / Mensuel",
      en: "Open Space — Year-Round / Monthly Desk",
      es: "Open Space — Suscripción Anual / Mensual"
    },
    category: "open-space",
    area: {
      fr: "30 postes au total",
      en: "30 desks total",
      es: "30 puestos totales"
    },
    capacity: {
      fr: "10 postes à 199€ HT · 20 postes à 250€ HT",
      en: "First 10 desks €199 · Remaining 20 at €250",
      es: "10 primeros a 199€ · 20 restantes a 250€"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "199€ / 250€",
        en: "€199 / €250",
        es: "199€ / 250€"
      },
      tax: { fr: "HT", en: "excl. VAT", es: "+ IVA" },
      period: {
        fr: "par mois",
        en: "per month",
        es: "al mes"
      },
      note: {
        fr: "Demande directe sur le site · Visite incluse",
        en: "Direct request via website form",
        es: "Solicitud directa en el sitio web"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 30,
      available: 30,
      status: {
        fr: "30 postes · Offre 199€ HT ouverte",
        en: "30 desks · €199 launch tier open",
        es: "30 puestos · Tarifa 199€ disponible"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/open-spaces/open-space-1.png",
    features: {
      fr: [
        "199€ HT / mois pour les 10 premiers postes réservés",
        "250€ HT / mois pour les 20 postes suivants",
        "Postes spacieux avec cloisonnettes, caissons & fauteuils ergonomiques",
        "Accès complet cuisines, espace chill & salle de sport"
      ],
      en: [
        "€199 excl. VAT / month for the first 10 desks",
        "€250 excl. VAT / month for the remaining 20 desks",
        "Spacious desks with privacy dividers, drawers & ergonomic seating",
        "Full access to kitchens, chill-out lounge & gym"
      ],
      es: [
        "199€ + IVA / mes para los primeros 10 puestos",
        "250€ + IVA / mes para los 20 puestos restantes",
        "Amplios escritorios ergonómicos con almacenaje",
        "Acceso total a cocinas, zona chill y gimnasio"
      ]
    },
    highlight: {
      fr: "Profitez du tarif préférentiel de 199€ HT/mois sur les 10 premiers postes (30 postes au total).",
      en: "Lock in the €199 excl. VAT/month rate across our first 10 desks within a 30-desk skylit coworking studio.",
      es: "Aproveche la tarifa de 199€ + IVA/mes para los 10 primeros puestos (30 puestos en total)."
    },
    description: {
      fr: "Un espace coworking lumineux et inspirant sous verrière avec 30 postes ergonomiques, coins lounge et accès à toutes les commodités Maison Tourny.",
      en: "Bright skylit coworking studio featuring 30 ergonomic desks, acoustic serenity, and full access to all shared building facilities.",
      es: "Espacio coworking luminoso con 30 puestos ergonómicos y acceso completo a todas las zonas comunes."
    }
  },
  {
    id: "open-space-flexible",
    slug: "open-space-journee-demi-journee",
    name: {
      fr: "Open Space — Pass Journée & Demi-Journée",
      en: "Open Space — Day & Half-Day Pass",
      es: "Open Space — Pase Diario y Media Jornada"
    },
    category: "open-space",
    area: {
      fr: "Accès flexible",
      en: "Flexible pass",
      es: "Pase flexible"
    },
    capacity: {
      fr: "À la demi-journée ou journée",
      en: "Half-day or full-day flexibility",
      es: "Media jornada o día completo"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "10€ / 20€",
        en: "€10 / €20",
        es: "10€ / 20€"
      },
      tax: { fr: "HT", en: "excl. VAT", es: "+ IVA" },
      period: {
        fr: "½j / journée",
        en: "½-day / full day",
        es: "½ día / día"
      },
      note: {
        fr: "Réservation instantanée sur Tydeck",
        en: "Instant booking via Tydeck",
        es: "Reserva instantánea en Tydeck"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.openSpace,
    availability: {
      total: 30,
      available: 30,
      status: {
        fr: "10€ HT ½j · 20€ HT journée",
        en: "€10 ½-day · €20 full day",
        es: "10€ ½ día · 20€ día"
      },
      badgeClass: "bg-blue-100 text-blue-800 border-blue-300"
    },
    image: "/images/tourny/open-spaces/open-space-2.png",
    features: {
      fr: [
        "10€ HT la demi-journée / 20€ HT la journée complète",
        "Fibre optique haut débit & lampes de bureau individuelles",
        "Accès libre aux cuisines équipées, salon chill & salle de sport",
        "Réservation directe via Tydeck sans engagement"
      ],
      en: [
        "€10 excl. VAT for half a day / €20 excl. VAT for a full day",
        "Ultra-fast Wi-Fi & dedicated individual task lighting",
        "Complimentary access to kitchens, chill-out lounge & gym",
        "Simple zero-commitment reservation on Tydeck"
      ],
      es: [
        "10€ + IVA media jornada / 20€ + IVA jornada completa",
        "Wi-Fi de alta velocidad e iluminación individual",
        "Acceso incluido a cocinas, zona chill y gimnasio",
        "Reserva flexible en Tydeck sin permanencia"
      ]
    },
    highlight: {
      fr: "Travaillez à la carte dès 10€ HT la demi-journée ou 20€ HT la journée au cœur de Bordeaux.",
      en: "Drop in seamlessly from €10 excl. VAT half-day or €20 excl. VAT full day in central Bordeaux.",
      es: "Trabaje con total flexibilidad desde 10€ + IVA media jornada o 20€ + IVA el día entero."
    },
    description: {
      fr: "Idéal pour les télétravailleurs, consultants et professionnels de passage recherchant un poste confortable à la journée ou demi-journée.",
      en: "Perfect for visiting professionals, freelancers, and hybrid workers needing a premium desk by the day or half-day.",
      es: "Ideal para profesionales en movilidad que necesitan un puesto cómodo por horas o días."
    }
  },

  // =========================================================================
  // MEETING ROOMS (2 small rooms €120/€200 + 1 large wooden-table room €150/€220)
  // =========================================================================
  {
    id: "meeting-room-small-1",
    slug: "petite-salle-reunion-intendance",
    name: {
      fr: "Salle de Réunion 1 — Salon Intendance",
      en: "Meeting Room 1 — Intendance Suite",
      es: "Sala de Reuniones 1 — Salón Intendance"
    },
    category: "meeting-room",
    area: {
      fr: "Petite salle équipée",
      en: "Small meeting room",
      es: "Sala mediana equipada"
    },
    capacity: {
      fr: "6 participants",
      en: "6 participants",
      es: "6 participantes"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "120€ / 200€",
        en: "€120 / €200",
        es: "120€ / 200€"
      },
      tax: { fr: "HT", en: "excl. VAT", es: "+ IVA" },
      period: {
        fr: "½j / journée",
        en: "½-day / full day",
        es: "½ día / día"
      },
      note: {
        fr: "Réservation via Tydeck · Visite possible",
        en: "Book via Tydeck · Tour available",
        es: "Reserva en Tydeck · Visita disponible"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.meetingRoom1,
    availability: {
      total: 2,
      available: 2,
      status: {
        fr: "120€ HT ½j · 200€ HT journée",
        en: "€120 ½-day · €200 full day",
        es: "120€ ½ día · 200€ día"
      },
      badgeClass: "bg-purple-100 text-purple-800 border-purple-300"
    },
    image: "/images/tourny/meeting-rooms/meeting-room-small-1.png",
    features: {
      fr: [
        "120€ HT la demi-journée / 200€ HT la journée complète",
        "Grand écran TV de présentation & connexion sans fil",
        "Fibre dédiée, moulures & lumière naturelle",
        "Accès aux cuisines équipées & boissons pour vos invités"
      ],
      en: [
        "€120 excl. VAT half-day / €200 excl. VAT full day",
        "Large presentation TV display & wireless screen sharing",
        "High-speed fiber, classic mouldings & street view window",
        "Equipped kitchen & hospitality access for all attendees"
      ],
      es: [
        "120€ + IVA media jornada / 200€ + IVA día entero",
        "Gran pantalla TV de presentación",
        "Fibra dedicada y luz natural con balcón",
        "Acceso a cocina equipada y bebidas para invitados"
      ]
    },
    highlight: {
      fr: "Salon de réunion élégant et feutré avec écran de présentation pour vos rendez-vous clients.",
      en: "Refined boutique meeting room with large screen display and classic Bordeaux windows.",
      es: "Elegante sala de reuniones privada con pantalla de presentación y luz natural."
    },
    description: {
      fr: "L'une de nos 2 salles de réunion format comité, idéale pour vos réunions d'équipe, entretiens ou présentations clients.",
      en: "One of two smaller boutique meeting rooms designed for client presentations, interviews, and focused workshops.",
      es: "Una de nuestras 2 salas de reuniones medianas, ideal para presentaciones y comités."
    }
  },
  {
    id: "meeting-room-small-2",
    slug: "petite-salle-reunion-tourny",
    name: {
      fr: "Salle de Réunion 2 — Salon Atelier",
      en: "Meeting Room 2 — Atelier Suite",
      es: "Sala de Reuniones 2 — Salón Atelier"
    },
    category: "meeting-room",
    area: {
      fr: "Petite salle équipée",
      en: "Small meeting room",
      es: "Sala mediana equipada"
    },
    capacity: {
      fr: "6 participants",
      en: "6 participants",
      es: "6 participantes"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "120€ / 200€",
        en: "€120 / €200",
        es: "120€ / 200€"
      },
      tax: { fr: "HT", en: "excl. VAT", es: "+ IVA" },
      period: {
        fr: "½j / journée",
        en: "½-day / full day",
        es: "½ día / día"
      },
      note: {
        fr: "Réservation via Tydeck · Visite possible",
        en: "Book via Tydeck · Tour available",
        es: "Reserva en Tydeck · Visita disponible"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.meetingRoom2,
    availability: {
      total: 2,
      available: 2,
      status: {
        fr: "120€ HT ½j · 200€ HT journée",
        en: "€120 ½-day · €200 full day",
        es: "120€ ½ día · 200€ día"
      },
      badgeClass: "bg-purple-100 text-purple-800 border-purple-300"
    },
    image: "/images/tourny/meeting-rooms/meeting-room-small-2.png",
    features: {
      fr: [
        "120€ HT la demi-journée / 200€ HT la journée complète",
        "Grand tableau blanc magnétique & climatisation réversible",
        "Table en bois chaleureuse pour 6 à 8 personnes",
        "Réservation directe via Tydeck ou visite préalable"
      ],
      en: [
        "€120 excl. VAT half-day / €200 excl. VAT full day",
        "Full-width whiteboard & reversible air conditioning",
        "Warm wooden table seating up to 8 attendees",
        "Instant Tydeck booking or building tour available"
      ],
      es: [
        "120€ + IVA media jornada / 200€ + IVA día entero",
        "Pizarra blanca de gran formato y climatización",
        "Mesa de madera con capacidad para 6 a 8 personas",
        "Reserva vía Tydeck o visita previa disponible"
      ]
    },
    highlight: {
      fr: "Salle modulable et climatisée avec grand tableau blanc pour vos ateliers et sessions de travail.",
      en: "Air-conditioned workshop meeting room equipped with full-width whiteboard and warm oak table.",
      es: "Sala climatizada con gran pizarra para sesiones creativas y talleres."
    },
    description: {
      fr: "Notre seconde salle de réunion intime, climatisée et parfaitement équipée pour vos séances de brainstorming et formations.",
      en: "Our second intimate meeting room, air-conditioned and designed for productive team sessions and workshops.",
      es: "Nuestra segunda sala mediana, climatizada y equipada para reuniones y formación."
    }
  },
  {
    id: "meeting-room-large",
    slug: "grande-salle-reunion-table-bois",
    name: {
      fr: "Salle de Réunion 3 — Grande Salle (Table en Bois Massif)",
      en: "Meeting Room 3 — Large Boardroom (Solid Wood Table)",
      es: "Sala de Reuniones 3 — Gran Sala (Mesa de Madera)"
    },
    category: "meeting-room",
    area: {
      fr: "Grande salle de prestige",
      en: "Large boardroom",
      es: "Gran sala de juntas"
    },
    capacity: {
      fr: "10 participants",
      en: "10 participants",
      es: "10 participantes"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "150€ / 220€",
        en: "€150 / €220",
        es: "150€ / 220€"
      },
      tax: { fr: "HT", en: "excl. VAT", es: "+ IVA" },
      period: {
        fr: "½j / journée",
        en: "½-day / full day",
        es: "½ día / día"
      },
      note: {
        fr: "Réservation via Tydeck · Visite possible",
        en: "Book via Tydeck · Tour available",
        es: "Reserva en Tydeck · Visita disponible"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.meetingRoom3,
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "150€ HT ½j · 220€ HT journée",
        en: "€150 ½-day · €220 full day",
        es: "150€ ½ día · 220€ día"
      },
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-300"
    },
    image: "/images/tourny/meeting-rooms/meeting-room-large.png",
    features: {
      fr: [
        "150€ HT la demi-journée / 220€ HT la journée complète",
        "Majestueuse table en bois massif, cheminée & murs bleu profond",
        "Grand écran mobile, paperboard & fibre très haut débit",
        "Accès complet aux cuisines équipées & pauses café"
      ],
      en: [
        "€150 excl. VAT half-day / €220 excl. VAT full day",
        "Bespoke live-edge wooden boardroom table & historic fireplace",
        "Large rolling presentation screen, flipchart & fast fiber",
        "Complimentary access to equipped kitchens & lounges"
      ],
      es: [
        "150€ + IVA media jornada / 220€ + IVA día entero",
        "Espectacular mesa de madera maciza y chimenea original",
        "Gran pantalla móvil, rotafolios y fibra dedicada",
        "Acceso a cocinas equipadas para pausas de café"
      ]
    },
    highlight: {
      fr: "Notre grande salle de direction avec sa spectaculaire table en bois massif et cheminée d'époque.",
      en: "Our signature executive boardroom anchored by a handcrafted solid wood table and period fireplace.",
      es: "Nuestra sala insignia con su imponente mesa de madera maciza y chimenea histórica."
    },
    description: {
      fr: "Le lieu d'exception pour vos comités de direction, séminaires ou signatures stratégiques au cœur de Bordeaux.",
      en: "Ideal for executive boards, strategy offsites, and client workshops in a dramatic heritage setting.",
      es: "El escenario perfecto para consejos de dirección, seminarios y reuniones clave."
    }
  },
  {
    id: "meeting-room-4",
    slug: "salle-reunion-4-salon-lounge",
    name: {
      fr: "Salle de Réunion 4 — Salon Lounge",
      en: "Meeting Room 4 — Chill Lounge Suite",
      es: "Sala de Reuniones 4 — Salón Lounge"
    },
    category: "meeting-room",
    area: {
      fr: "Salon privatisable",
      en: "Private lounge suite",
      es: "Salón privado"
    },
    capacity: {
      fr: "10 participants",
      en: "10 participants",
      es: "10 participantes"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "Sur Tydeck",
        en: "Live Rates",
        es: "Ver Tydeck"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "tarifs en direct",
        en: "on Tydeck",
        es: "en Tydeck"
      },
      note: {
        fr: "Réservation via Tydeck · Visite possible",
        en: "Book via Tydeck · Tour available",
        es: "Reserva en Tydeck · Visita disponible"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.meetingRoom4,
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "Jusqu'à 10 pers. · Sur Tydeck",
        en: "Up to 10 guests · On Tydeck",
        es: "Hasta 10 pers. · En Tydeck"
      },
      badgeClass: "bg-teal-100 text-teal-800 border-teal-300"
    },
    image: "/images/tourny/shared/chill-lounge-1.png",
    features: {
      fr: [
        "Capacité jusqu'à 10 participants en format créatif",
        "Grand écran de présentation & paperboard sur roulettes",
        "Canapés cuir, lumière naturelle & ambiance feutrée",
        "Réservation directe via Tydeck ou visite préalable"
      ],
      en: [
        "Seats up to 10 people in a warm, creative lounge setup",
        "Large mobile presentation screen & flipchart included",
        "Leather seating, natural light & acoustic comfort",
        "Instant Tydeck booking or pre-visit tour available"
      ],
      es: [
        "Capacidad para 10 personas en formato creativo",
        "Gran pantalla móvil y pizarra para talleres",
        "Sofás de cuero y abundante luz natural",
        "Reserva directa en Tydeck o visita previa"
      ]
    },
    highlight: {
      fr: "Un format salon chaleureux pour vos ateliers créatifs, comités ou réunions informelles jusqu'à 10 personnes.",
      en: "A relaxed lounge boardroom setting for creative workshops, offsites, and client discussions up to 10 guests.",
      es: "Un salón acogedor ideal para talleres creativos y reuniones hasta 10 personas."
    },
    description: {
      fr: "Espace modulable équipé d'un écran sur roulettes et d'assises lounge, réservable à la carte sur Tydeck.",
      en: "Versatile lounge-style meeting room equipped with mobile presentation display and leather seating, bookable via Tydeck.",
      es: "Sala tipo lounge equipada con pantalla móvil y sofás confortables, disponible en Tydeck."
    }
  },

  // =========================================================================
  // SHARED SPACES (Accessible to everyone in the building)
  // =========================================================================
  {
    id: "shared-kitchens",
    slug: "cuisines-equipees-espace-cafe",
    name: {
      fr: "Cuisines Équipées & Bars à Café",
      en: "Equipped Kitchens & Coffee Bars",
      es: "Cocinas Equipadas & Zona Café"
    },
    category: "common-areas",
    area: {
      fr: "Inclus pour tous",
      en: "Included for all",
      es: "Incluido para todos"
    },
    capacity: {
      fr: "Accessible à tous les membres",
      en: "Accessible to everyone in the building",
      es: "Acceso libre para todos los miembros"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "Inclus",
        en: "Included",
        es: "Incluido"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "pour tout l'immeuble",
        en: "for all members",
        es: "para el edificio"
      },
      note: {
        fr: "Plusieurs cuisines à disposition",
        en: "Multiple kitchens across floors",
        es: "Varias cocinas en el edificio"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 4,
      available: 4,
      status: {
        fr: "Inclus pour tous les résidents",
        en: "Open to all building members",
        es: "Incluido para todos"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/shared/kitchen-1.png",
    gallery: [
      "/images/tourny/shared/kitchen-1.png",
      "/images/tourny/shared/kitchen-2.png",
      "/images/tourny/shared/kitchen-3.png",
      "/images/tourny/shared/kitchen-4.png"
    ],
    features: {
      fr: [
        "Plusieurs cuisines conviviales avec grandes tables en bois",
        "Machines à café professionnelles, thés & réfrigérateurs",
        "Vaisselle complète, micro-ondes & points d'eau",
        "Idéal pour déjeuner sur place ou partager un café"
      ],
      en: [
        "Multiple bright kitchens with large communal wooden tables",
        "Commercial bean-to-cup coffee stations & refrigerators",
        "Full cookware, dishware, and dining seating",
        "Accessible to every member across the entire building"
      ],
      es: [
        "Varias cocinas luminosas con amplias mesas de madera",
        "Máquinas de café profesionales y frigoríficos",
        "Vajilla completa y zona de comedor",
        "Acceso libre para todos los usuarios del edificio"
      ]
    },
    highlight: {
      fr: "Des cuisines chaleureuses et lumineuses sous verrière accessibles à tous les étages.",
      en: "Sunlit communal kitchens and espresso bars open to every member in the building.",
      es: "Cocinas acogedoras y luminosas disponibles para todos en el edificio."
    },
    description: {
      fr: "Chaque membre du bâtiment profite librement de nos cuisines entièrement équipées pour les pauses café et déjeuners d'équipe.",
      en: "Enjoy thoughtfully designed kitchens across the building, equipped for coffee breaks and team lunches.",
      es: "Disfrute de cocinas totalmente equipadas en todo el edificio para sus pausas y comidas."
    }
  },
  {
    id: "shared-lounge",
    slug: "salon-detente-chill-lounge",
    name: {
      fr: "Espaces Détente & Chill-Out Lounges",
      en: "Chill-Out Lounges & Relaxation",
      es: "Salones Chill-Out & Descanso"
    },
    category: "common-areas",
    area: {
      fr: "Inclus pour tous",
      en: "Included for all",
      es: "Incluido para todos"
    },
    capacity: {
      fr: "Accessible à tous les membres",
      en: "Accessible to everyone in the building",
      es: "Acceso libre para todos los miembros"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "Inclus",
        en: "Included",
        es: "Incluido"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "pour tout l'immeuble",
        en: "for all members",
        es: "para el edificio"
      },
      note: {
        fr: "Salons confortables & discussions informelles",
        en: "Soft seating & informal catch-ups",
        es: "Salones confortables y charlas"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 2,
      available: 2,
      status: {
        fr: "Inclus pour tous les résidents",
        en: "Open to all building members",
        es: "Incluido para todos"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/shared/chill-lounge-1.png",
    gallery: [
      "/images/tourny/shared/chill-lounge-1.png",
      "/images/tourny/shared/chill-lounge-2.png"
    ],
    features: {
      fr: [
        "Canapés en cuir & fauteuils en rotin baignés de lumière",
        "Écran mobile & paperboard pour échanges informels",
        "Ambiance chaleureuse et reposante entre deux sessions",
        "Accessible à tous les membres du bâtiment"
      ],
      en: [
        "Leather sofas, woven armchairs & warm natural daylight",
        "Rolling screen & whiteboard for casual huddles",
        "Relaxed atmosphere to unwind or read between meetings",
        "Open access for all Maison Tourny members"
      ],
      es: [
        "Sofás de cuero y sillones luminosos para desconectar",
        "Pantalla móvil y pizarra para charlas informales",
        "Ambiente acogedor entre reuniones",
        "Acceso libre para todos los miembros"
      ]
    },
    highlight: {
      fr: "Des salons cosy décorés avec goût pour décompresser ou échanger en toute simplicité.",
      en: "Sunlit residential-style lounges designed for decompression and informal conversations.",
      es: "Salones luminosos de estilo residencial ideales para relajarse o conversar."
    },
    description: {
      fr: "Deux espaces chill-out chaleureux à votre disposition dans l'immeuble pour faire une pause, lire ou accueillir un invité.",
      en: "Welcoming chill-out lounges available to everyone in the building to recharge, connect, or host casual chats.",
      es: "Zonas de descanso acogedoras a disposición de todo el edificio."
    }
  },
  {
    id: "shared-gym",
    slug: "salle-de-sport-privee",
    name: {
      fr: "Salle de Sport Privée",
      en: "On-Site Gym & Fitness Room",
      es: "Gimnasio Privado en el Edificio"
    },
    category: "common-areas",
    area: {
      fr: "Inclus pour tous",
      en: "Included for all",
      es: "Incluido para todos"
    },
    capacity: {
      fr: "Accessible à tous les membres",
      en: "Accessible to everyone in the building",
      es: "Acceso libre para todos los miembros"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "Inclus",
        en: "Included",
        es: "Incluido"
      },
      tax: { fr: "", en: "", es: "" },
      period: {
        fr: "pour tout l'immeuble",
        en: "for all members",
        es: "para el edificio"
      },
      note: {
        fr: "Équipement complet musculation & cardio",
        en: "Cardio, weights, mats & showers",
        es: "Cardio, pesas y colchonetas"
      }
    },
    bookingMode: "tour-only",
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "Inclus pour tous les résidents",
        en: "Open to all building members",
        es: "Incluido para todos"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/shared/gym-sport.png",
    features: {
      fr: [
        "Vélo d'intérieur, banc de musculation, haltères & station traction",
        "Tapis de yoga et ballon de fitness à disposition",
        "Vestiaires & serviettes pour s'entraîner avant ou entre deux réunions",
        "Accessible gratuitement à tous les résidents de l'immeuble"
      ],
      en: [
        "Stationary bike, bench press, free weights & pull-up station",
        "Yoga mats, stability balls & fresh towels provided",
        "Train comfortably before work or during lunch breaks",
        "Included for everyone working inside Maison Tourny"
      ],
      es: [
        "Bicicleta estática, banco de pesas, mancuernas y barra",
        "Esterillas de yoga y toallas disponibles",
        "Entrene cómodamente antes del trabajo o al mediodía",
        "Acceso gratuito para todos los miembros del edificio"
      ]
    },
    highlight: {
      fr: "Un studio de sport privé directement dans votre immeuble pour conjuguer performance et bien-être.",
      en: "A private fitness studio right inside the building so you can train effortlessly around your workday.",
      es: "Estudio fitness privado dentro del propio edificio para entrenar sin desplazamientos."
    },
    description: {
      fr: "Accessible à l'ensemble des résidents et coworkers : entraînez-vous sur place sans abonnement supplémentaire.",
      en: "Complimentary access for all members in the building—cardio, strength equipment, and yoga mats right on site.",
      es: "Acceso gratuito para todos los residentes y coworkers con equipamiento completo."
    }
  }
];

export interface BuildingStat {
  number: string;
  unit?: string;
  label: { fr: string; en: string; es: string };
  detail: { fr: string; en: string; es: string };
}

export const BUILDING_STATS: BuildingStat[] = [
  {
    number: "30",
    label: {
      fr: "Postes en open space",
      en: "Open-space desks",
      es: "Puestos en open space"
    },
    detail: {
      fr: "Dès 199€ HT/mois · Pass 10€ / 20€",
      en: "From €199/mo · €10 / €20 pass",
      es: "Desde 199€/mes · Pase 10€ / 20€"
    }
  },
  {
    number: "3",
    label: {
      fr: "Salles de réunion",
      en: "Meeting rooms",
      es: "Salas de reuniones"
    },
    detail: {
      fr: "2 petites (120€/200€) · 1 grande (150€/220€)",
      en: "2 small (€120/€200) · 1 large (€150/€220)",
      es: "2 medianas (120€/200€) · 1 grande (150€/220€)"
    }
  },
  {
    number: "5+",
    label: {
      fr: "Bureaux privatifs",
      en: "Private offices",
      es: "Oficinas privadas"
    },
    detail: {
      fr: "Sur devis · Visite sur rendez-vous",
      en: "Pricing on request · Private tour",
      es: "Precio a consultar · Visita privada"
    }
  },
  {
    number: "100%",
    label: {
      fr: "Espaces partagés inclus",
      en: "Shared amenities included",
      es: "Zonas comunes incluidas"
    },
    detail: {
      fr: "Cuisines, salon chill & salle de sport",
      en: "Kitchens, chill lounge & gym",
      es: "Cocinas, zona chill y gimnasio"
    }
  }
];
