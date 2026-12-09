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
  hiddenOnWebsite?: boolean;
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
    hourlyRate?: {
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
    slug: "bureau-privatif-riviere-sans-retour",
    name: {
      fr: "Bureau Privatif - Rivière Sans Retour",
      en: "Private Office - Rivière Sans Retour",
      es: "Despacho Privado - Rivière Sans Retour"
    },
    category: "private-office",
    area: {
      fr: "Sur mesure",
      en: "Tailored suite",
      es: "A medida"
    },
    capacity: {
      fr: "4 postes",
      en: "4 workstations",
      es: "4 puestos"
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
    slug: "bureau-privatif-el-dorado",
    name: {
      fr: "Bureau Privatif - El Dorado",
      en: "Private Office - El Dorado",
      es: "Despacho Privado - El Dorado"
    },
    category: "private-office",
    area: {
      fr: "Sur mesure",
      en: "Tailored suite",
      es: "A medida"
    },
    capacity: {
      fr: "3 postes",
      en: "3 workstations",
      es: "3 puestos"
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
    slug: "bureau-privatif-citizen-kane",
    name: {
      fr: "Bureau Privatif - Citizen Kane",
      en: "Private Office - Citizen Kane",
      es: "Despacho Privado - Citizen Kane"
    },
    category: "private-office",
    area: {
      fr: "Grand volume",
      en: "Large suite",
      es: "Gran volumen"
    },
    capacity: {
      fr: "8 postes",
      en: "8 workstations",
      es: "8 puestos"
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
    hiddenOnWebsite: true,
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
      available: 0,
      status: {
        fr: "Occupé (clients en place)",
        en: "Occupied (clients moved in)",
        es: "Ocupado"
      },
      badgeClass: "bg-slate-100 text-slate-700 border-slate-300"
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
    slug: "bureau-privatif-la-panthere-rose",
    name: {
      fr: "Bureau Privatif - La Panthère Rose",
      en: "Private Office - La Panthère Rose",
      es: "Despacho Privado - La Panthère Rose"
    },
    category: "private-office",
    area: {
      fr: "Dernier étage",
      en: "Top floor",
      es: "Última planta"
    },
    capacity: {
      fr: "6 postes",
      en: "6 workstations",
      es: "6 puestos"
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
      fr: "Bureau privatif lumineux de 6 postes au dernier étage avec coin salon intégré et accès complet aux espaces partagés.",
      en: "Bright 6-desk private top-floor suite featuring a lounge corner and full access to all Maison Tourny amenities.",
      es: "Luminosa suite privada de 6 puestos en la última planta con rincón lounge y acceso a todas las zonas comunes."
    }
  },
  {
    id: "private-office-6",
    slug: "bureau-privatif-casablanca",
    name: {
      fr: "Bureau Privatif - Casablanca",
      en: "Private Office - Casablanca",
      es: "Despacho Privado - Casablanca"
    },
    category: "private-office",
    area: {
      fr: "Grand volume",
      en: "Large suite",
      es: "Gran volumen"
    },
    capacity: {
      fr: "10 postes",
      en: "10 workstations",
      es: "10 puestos"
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
    image: "/images/tourny/private-offices/office-casablanca.jpg",
    features: {
      fr: [
        "10 postes spacieux sur parquet massif bordelais",
        "Doubles portes-fenêtres & balcons fer forgé très lumineux",
        "Accès libre cuisines, espace chill & salle de sport",
        "Fibre optique dédiée & accès sécurisé 24h/24 et 7j/7"
      ],
      en: [
        "10 spacious workstations on solid Bordeaux hardwood floors",
        "Twin full-height balcony windows with abundant daylight",
        "Full access to 3 kitchens, chill-out lounge & gym",
        "Dedicated high-speed fiber & 24/7 secure entry"
      ],
      es: [
        "10 amplios puestos sobre parqué de madera auténtica",
        "Grandes ventanales con balcón y excelente luminosidad",
        "Acceso total a cocinas, salón chill y gimnasio",
        "Fibra dedicada y acceso seguro 24/7"
      ]
    },
    highlight: {
      fr: "Grande suite de 10 postes avec caractère bordelais, boiseries bordeaux et lumière traversante.",
      en: "Spacious 10-desk suite blending heritage woodwork, bold art accents, and sunlit French balconies.",
      es: "Amplia suite para 10 puestos con madera noble y balcones llenos de luz."
    },
    description: {
      fr: "Un plateau privatif généreux de 10 postes pensé pour les équipes ambitieuses recherchant prestige, volume et luminosité au cœur de Tourny.",
      en: "A generous 10-desk private suite crafted for growing teams seeking architectural prestige and sunlit focus at 30 Allées de Tourny.",
      es: "Generosa suite privada de 10 puestos ideal para equipos que buscan amplitud y luz natural."
    }
  },
  {
    id: "private-office-7",
    slug: "bureau-privatif-fenetre-sur-cour",
    name: {
      fr: "Bureau Privatif - Fenêtre sur Cour",
      en: "Private Office - Fenêtre sur Cour",
      es: "Despacho Privado - Fenêtre sur Cour"
    },
    category: "private-office",
    area: {
      fr: "Sur cour calme",
      en: "Quiet courtyard",
      es: "Patio tranquilo"
    },
    capacity: {
      fr: "4 postes",
      en: "4 workstations",
      es: "4 puestos"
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
    image: "/images/tourny/private-offices/office-fenetre-sur-cour.png",
    features: {
      fr: [
        "4 postes équipés avec caissons privatifs & lampes laiton",
        "Haute fenêtre donnant sur le calme de la cour intérieure",
        "Accès libre aux 3 cuisines, espaces chill & salle de sport",
        "Moulures d'époque, coin fauteuil & fibre très haut débit"
      ],
      en: [
        "4 turnkey desks with lockable pedestals & brass lamps",
        "Tall window overlooking the tranquil inner courtyard",
        "Full access to 3 kitchens, chill lounge & on-site gym",
        "Classic crown mouldings, reading chair & dedicated fiber"
      ],
      es: [
        "4 puestos equipados con cajoneras y lámparas de latón",
        "Gran ventanal hacia el tranquilo patio interior",
        "Acceso total a las 3 cocinas, zona chill y gimnasio",
        "Molduras clásicas, rincón de lectura y fibra óptica"
      ]
    },
    highlight: {
      fr: "Suite intimiste et calme donnant sur la cour, alliant soubassements carmin et finitions en laiton.",
      en: "Serene courtyard-facing 4-desk suite pairing warm terracotta wainscoting with brass lighting.",
      es: "Tranquila suite de 4 puestos orientada al patio interior con acabados elegantes."
    },
    description: {
      fr: "Bureau privatif de 4 postes au calme absolu, décoré avec soin et donnant sur les façades en pierre de la cour.",
      en: "Peaceful 4-workstation private office overlooking historic courtyard stone architecture with full building amenities included.",
      es: "Despacho privado de 4 puestos tranquilo y elegante con acceso a todos los servicios del edificio."
    }
  },
  {
    id: "private-office-8",
    slug: "bureau-privatif-le-guepard",
    name: {
      fr: "Bureau Privatif - Le Guépard",
      en: "Private Office - Le Guépard",
      es: "Despacho Privado - Le Guépard"
    },
    category: "private-office",
    area: {
      fr: "Suite de charme",
      en: "Heritage suite",
      es: "Suite con encanto"
    },
    capacity: {
      fr: "6 postes",
      en: "6 workstations",
      es: "6 puestos"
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
    image: "/images/tourny/private-offices/office-le-guepard.jpg",
    features: {
      fr: [
        "6 postes spacieux autour d'une grande table en chêne",
        "Panneaux acoustiques muraux, buffet de rangement & éclairage design",
        "Accès libre aux 3 cuisines, espaces chill & salle de sport",
        "Grande fenêtre sur cour/balcon, fibre dédiée & accès 24/7"
      ],
      en: [
        "6 spacious workstations around a collaborative oak desk",
        "Wall acoustic panels, credenza storage & designer pendant",
        "Full access to 3 kitchens, chill lounge & gym",
        "Full-height French window, fiber internet & 24/7 entry"
      ],
      es: [
        "6 amplios puestos en gran mesa de roble",
        "Paneles acústicos, mueble de almacenaje y luminaria de diseño",
        "Acceso total a las 3 cocinas, salón chill y gimnasio",
        "Gran ventanal, fibra óptica dedicada y acceso 24/7"
      ]
    },
    highlight: {
      fr: "Bureau privatif raffiné de 6 postes aux teintes chaudes avec traitement acoustique et lumière naturelle.",
      en: "Warm-toned 6-desk heritage suite featuring acoustic wall panels and tall Bordeaux window light.",
      es: "Elegante despacho de 6 puestos con paneles acústicos y gran luz natural."
    },
    description: {
      fr: "Une suite privative clé en main pour 6 collaborateurs, baignée de lumière et connectée à tous les services de Maison Tourny.",
      en: "A turnkey 6-desk private suite combining architectural warmth, acoustic comfort, and full access to shared spaces.",
      es: "Suite privada llave en mano para 6 personas con todos los servicios de Maison Tourny incluidos."
    }
  },
  {
    id: "private-office-9",
    slug: "bureau-privatif-un-singe-en-hiver",
    name: {
      fr: "Bureau Privatif - Un singe en hiver",
      en: "Private Office - Un singe en hiver",
      es: "Despacho Privado - Un singe en hiver"
    },
    category: "private-office",
    area: {
      fr: "Suite lumineuse",
      en: "Bright suite",
      es: "Suite luminosa"
    },
    capacity: {
      fr: "4 postes",
      en: "4 workstations",
      es: "4 puestos"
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
    image: "/images/tourny/private-offices/office-un-singe-en-hiver.png",
    features: {
      fr: [
        "4 postes spacieux en face-à-face avec fauteuils vert sauge",
        "Ambiance apaisante, grande fenêtre sur rue & rangements",
        "Accès libre aux 3 cuisines, espaces chill & salle de sport",
        "Fibre optique ultra-rapide & accès sécurisé 24h/24 et 7j/7"
      ],
      en: [
        "4 spacious desks with velvet olive chairs & task lamps",
        "Calming natural light through tall heritage windows",
        "Full access to 3 kitchens, chill-out lounge & gym",
        "High-speed dedicated fiber & 24/7 badge entry"
      ],
      es: [
        "4 amplios escritorios con sillas ergonómicas en verde oliva",
        "Luminosidad natural a través de grandes ventanales",
        "Acceso total a las 3 cocinas, zona chill y gimnasio",
        "Fibra óptica de alta velocidad y acceso 24/7"
      ]
    },
    highlight: {
      fr: "Suite contemporaine de 4 postes aux tons vert olive, alliant confort acoustique et lumière naturelle.",
      en: "Serene 4-desk private suite styled in olive tones with generous individual desk space and natural light.",
      es: "Suite contemporánea de 4 puestos en tonos verde oliva con gran amplitud y luz natural."
    },
    description: {
      fr: "Bureau privatif fermé pour 4 personnes, prêt à accueillir votre équipe avec tout le confort de Maison Tourny.",
      en: "Enclosed 4-person private suite ready for immediate move-in, including full access to kitchens, lounges, and gym.",
      es: "Despacho privado cerrado para 4 personas listo para entrar a trabajar con todos los servicios."
    }
  },

  // =========================================================================
  // OPEN SPACES (30 desks total · Year-round via Website Form, Day passes via Tydeck)
  // =========================================================================
  {
    id: "open-space-monthly",
    slug: "open-space-abonnement-mensuel",
    name: {
      fr: "Open Space — Abonnement Mensuel",
      en: "Open Space — Monthly Desk",
      es: "Open Space — Suscripción Mensual"
    },
    category: "open-space",
    area: {
      fr: "2 open spaces · 30+ postes",
      en: "2 open spaces · 30+ desks",
      es: "2 open spaces · 30+ puestos"
    },
    capacity: {
      fr: "250€ HT / mois",
      en: "€250 excl. VAT / mo",
      es: "250€ + IVA / mes"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "250€",
        en: "€250",
        es: "250€"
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
        fr: "30+ postes · 250€ HT/mois",
        en: "30+ desks · €250/mo",
        es: "30+ puestos · 250€/mes"
      },
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300"
    },
    image: "/images/tourny/open-spaces/open-space-1.png",
    features: {
      fr: [
        "250€ HT par mois pour un poste permanent en open space",
        "2 espaces de travail ouverts totalisant plus de 30 postes",
        "Postes spacieux avec cloisonnettes, caissons & fauteuils ergonomiques",
        "Accès complet aux 3 cuisines, espaces chill & salle de sport"
      ],
      en: [
        "€250 excl. VAT / month for a dedicated open-space desk",
        "2 sunlit open-space studios with 30+ desks total",
        "Spacious desks with privacy dividers, drawers & ergonomic seating",
        "Full access to 3 kitchens, chill-out lounge & gym"
      ],
      es: [
        "250€ + IVA / mes por un puesto permanente",
        "2 zonas open space con más de 30 puestos en total",
        "Amplios escritorios ergonómicos con almacenaje",
        "Acceso total a las 3 cocinas, zona chill y gimnasio"
      ]
    },
    highlight: {
      fr: "250€ HT par mois : travaillez au sein de nos 2 open spaces lumineux totalisant plus de 30 postes.",
      en: "€250 excl. VAT/month for a dedicated desk across our 2 bright open spaces (30+ desks total).",
      es: "250€ + IVA/mes en nuestros 2 espacios open space luminosos con más de 30 puestos."
    },
    description: {
      fr: "Deux espaces coworking lumineux et inspirants avec plus de 30 postes ergonomiques, à 250€ HT/mois, avec accès complet aux 3 cuisines, chill et sport.",
      en: "Two bright open-space studios featuring 30+ ergonomic desks at €250 excl. VAT/month, including kitchens, chill lounges, and private gym.",
      es: "Dos luminosos espacios coworking con más de 30 puestos ergonómicos a 250€ + IVA/mes y todas las zonas comunes incluidas."
    }
  },
  {
    id: "open-space-flexible",
    slug: "open-space-journee-demi-journee",
    name: {
      fr: "Open Space — Pass Journée, ½ Journée & 10 Journées",
      en: "Open Space — Day, Half-Day & 10-Day Pass",
      es: "Open Space — Pase Diario, Media Jornada y 10 Días"
    },
    category: "open-space",
    area: {
      fr: "Accès flexible",
      en: "Flexible pass",
      es: "Pase flexible"
    },
    capacity: {
      fr: "10€ ½j · 20€ jour · 180€ les 10j",
      en: "€10 ½d · €20 day · €180 / 10 days",
      es: "10€ ½d · 20€ día · 180€ / 10 días"
    },
    pricing: {
      onRequest: false,
      amount: {
        fr: "10€ / 20€ / 180€",
        en: "€10 / €20 / €180",
        es: "10€ / 20€ / 180€"
      },
      tax: { fr: "HT", en: "excl. VAT", es: "+ IVA" },
      period: {
        fr: "½j / journée / pack 10 journées",
        en: "½-day / full day / 10-day pack",
        es: "½ día / día / bono 10 días"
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
        fr: "10€ ½j · 20€ jour · 180€ / 10j",
        en: "€10 ½d · €20 day · €180 / 10d",
        es: "10€ ½d · 20€ día · 180€ / 10d"
      },
      badgeClass: "bg-blue-100 text-blue-800 border-blue-300"
    },
    image: "/images/tourny/open-spaces/open-space-2.png",
    features: {
      fr: [
        "10€ HT la demi-journée · 20€ HT la journée",
        "180€ HT le pack de 10 journées",
        "Fibre optique haut débit & lampes de bureau individuelles",
        "Accès libre aux 3 cuisines, salon chill & salle de sport"
      ],
      en: [
        "€10 excl. VAT half-day · €20 excl. VAT full day",
        "€180 excl. VAT for a 10-day flexible pass",
        "Ultra-fast Wi-Fi & dedicated individual task lighting",
        "Complimentary access to 3 kitchens, chill lounge & gym"
      ],
      es: [
        "10€ + IVA media jornada · 20€ + IVA jornada completa",
        "180€ + IVA el bono de 10 días",
        "Wi-Fi de alta velocidad e iluminación individual",
        "Acceso incluido a cocinas, zona chill y gimnasio"
      ]
    },
    highlight: {
      fr: "Travaillez à la carte : 10€ HT la demi-journée, 20€ HT la journée ou 180€ HT les 10 journées.",
      en: "Flexible drop-in passes: €10 half-day, €20 full day, or €180 for 10 days excl. VAT.",
      es: "Pase flexible desde 10€ + IVA media jornada, 20€ + IVA el día o 180€ + IVA 10 días."
    },
    description: {
      fr: "Idéal pour les télétravailleurs et professionnels de passage : réservez à la demi-journée (10€ HT), à la journée (20€ HT) ou en carnet de 10 journées (180€ HT).",
      en: "Flexible coworking passes for visiting professionals and hybrid workers: €10 half-day, €20 full day, or €180 for 10 days excl. VAT via Tydeck.",
      es: "Ideal para profesionales en movilidad: pase de media jornada (10€), día completo (20€) o bono de 10 días (180€)."
    }
  },

  // =========================================================================
  // MEETING ROOMS (Le Lauréat, Conquête, Colère, Diamants)
  // =========================================================================
  {
    id: "meeting-room-small-1",
    slug: "salle-reunion-le-laureat",
    name: {
      fr: "Salle de réunion - Le Lauréat",
      en: "Meeting Room - Le Lauréat",
      es: "Sala de reuniones - Le Lauréat"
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
        fr: "la demi-journée / la journée",
        en: "half-day / full day",
        es: "media jornada / día"
      },
      hourlyRate: {
        fr: "ou 45€ HT par heure",
        en: "or €45 excl. VAT / hour",
        es: "o 45€ + IVA por hora"
      },
      note: {
        fr: "Réservation via Tydeck",
        en: "Book via Tydeck",
        es: "Reserva en Tydeck"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.meetingRoom1,
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "45€ HT/h · 120€ ½j · 200€ jour",
        en: "€45/hr · €120 ½d · €200 day",
        es: "45€/h · 120€ ½d · 200€ día"
      },
      badgeClass: "bg-purple-100 text-purple-800 border-purple-300"
    },
    image: "/images/tourny/meeting-rooms/meeting-room-small-1.png",
    features: {
      fr: [
        "120€ HT ½j / 200€ HT journée · ou 45€ HT par heure",
        "Grand écran TV de présentation & connexion sans fil",
        "Fibre dédiée, moulures & lumière naturelle",
        "Accès aux 3 cuisines équipées & boissons pour vos invités"
      ],
      en: [
        "€120 excl. VAT ½-day / €200 full day · or €45 excl. VAT/hr",
        "Large presentation TV display & wireless screen sharing",
        "High-speed fiber, classic mouldings & street view window",
        "Equipped kitchen & hospitality access for all attendees"
      ],
      es: [
        "120€ ½ día / 200€ día entero · o 45€ + IVA por hora",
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
      fr: "Salle de réunion format comité idéale pour vos réunions d'équipe, entretiens ou présentations clients (dès 45€ HT/h).",
      en: "Boutique meeting room designed for client presentations, interviews, and focused workshops (from €45 excl. VAT/hr).",
      es: "Sala de reuniones ideal para presentaciones y comités (desde 45€ + IVA/h)."
    }
  },
  {
    id: "meeting-room-small-2",
    slug: "salle-reunion-conquete",
    name: {
      fr: "Salle de réunion - Conquête",
      en: "Meeting Room - Conquête",
      es: "Sala de reuniones - Conquête"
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
        fr: "la demi-journée / la journée",
        en: "half-day / full day",
        es: "media jornada / día"
      },
      hourlyRate: {
        fr: "ou 35€ HT par heure",
        en: "or €35 excl. VAT / hour",
        es: "o 35€ + IVA por hora"
      },
      note: {
        fr: "Réservation via Tydeck",
        en: "Book via Tydeck",
        es: "Reserva en Tydeck"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.meetingRoom2,
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "35€ HT/h · 120€ ½j · 200€ jour",
        en: "€35/hr · €120 ½d · €200 day",
        es: "35€/h · 120€ ½d · 200€ día"
      },
      badgeClass: "bg-purple-100 text-purple-800 border-purple-300"
    },
    image: "/images/tourny/meeting-rooms/meeting-room-small-2.png",
    features: {
      fr: [
        "120€ HT ½j / 200€ HT journée · ou 35€ HT par heure",
        "Grand tableau blanc magnétique & climatisation réversible",
        "Table en bois chaleureuse pour 6 à 8 personnes",
        "Réservation directe via Tydeck ou visite préalable"
      ],
      en: [
        "€120 excl. VAT ½-day / €200 full day · or €35 excl. VAT/hr",
        "Full-width whiteboard & reversible air conditioning",
        "Warm wooden table seating up to 8 attendees",
        "Instant Tydeck booking or building tour available"
      ],
      es: [
        "120€ ½ día / 200€ día entero · o 35€ + IVA por hora",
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
      fr: "Notre seconde salle de réunion intime, climatisée et parfaitement équipée pour vos séances de brainstorming et formations (dès 35€ HT/h).",
      en: "Our second intimate meeting room, air-conditioned and designed for productive team sessions and workshops (from €35 excl. VAT/hr).",
      es: "Nuestra segunda sala mediana, climatizada y equipada para reuniones y formación (desde 35€ + IVA/h)."
    }
  },
  {
    id: "meeting-room-large",
    slug: "salle-reunion-colere",
    name: {
      fr: "Salle de réunion - Colère",
      en: "Meeting Room - Colère",
      es: "Sala de reuniones - Colère"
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
        fr: "la demi-journée / la journée",
        en: "half-day / full day",
        es: "media jornada / día"
      },
      hourlyRate: {
        fr: "ou 50€ HT par heure",
        en: "or €50 excl. VAT / hour",
        es: "o 50€ + IVA por hora"
      },
      note: {
        fr: "Réservation via Tydeck",
        en: "Book via Tydeck",
        es: "Reserva en Tydeck"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.meetingRoom3,
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "50€ HT/h · 150€ ½j · 220€ jour",
        en: "€50/hr · €150 ½d · €220 day",
        es: "50€/h · 150€ ½d · 220€ día"
      },
      badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-300"
    },
    image: "/images/tourny/meeting-rooms/meeting-room-large.png",
    features: {
      fr: [
        "150€ HT ½j / 220€ HT journée · ou 50€ HT par heure",
        "Majestueuse table en bois massif, cheminée & murs bleu profond",
        "Grand écran mobile, paperboard & fibre très haut débit",
        "Accès complet aux 3 cuisines équipées & pauses café"
      ],
      en: [
        "€150 excl. VAT ½-day / €220 full day · or €50 excl. VAT/hr",
        "Bespoke live-edge wooden boardroom table & historic fireplace",
        "Large rolling presentation screen, flipchart & fast fiber",
        "Complimentary access to equipped kitchens & lounges"
      ],
      es: [
        "150€ ½ día / 220€ día entero · o 50€ + IVA por hora",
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
      fr: "Le lieu d'exception pour vos comités de direction, séminaires ou signatures stratégiques au cœur de Bordeaux (dès 50€ HT/h).",
      en: "Ideal for executive boards, strategy offsites, and client workshops in a dramatic heritage setting (from €50 excl. VAT/hr).",
      es: "El escenario perfecto para consejos de dirección, seminarios y reuniones clave (desde 50€ + IVA/h)."
    }
  },
  {
    id: "meeting-room-4",
    slug: "salle-reunion-diamants",
    name: {
      fr: "Salle de réunion - Diamants",
      en: "Meeting Room - Diamants",
      es: "Sala de reuniones - Diamants"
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
        fr: "220€ / 380€",
        en: "€220 / €380",
        es: "220€ / 380€"
      },
      tax: { fr: "HT", en: "excl. VAT", es: "+ IVA" },
      period: {
        fr: "220€ HT la demi-journée / 380€ HT la journée",
        en: "€220 excl. VAT half-day / €380 excl. VAT full day",
        es: "220€ + IVA media jornada / 380€ + IVA día"
      },
      hourlyRate: {
        fr: "ou 70€ HT par heure",
        en: "or €70 excl. VAT / hour",
        es: "o 70€ + IVA por hora"
      },
      note: {
        fr: "Réservation via Tydeck",
        en: "Book via Tydeck",
        es: "Reserva en Tydeck"
      }
    },
    bookingMode: "tydeck-and-visit",
    tydeckUrl: TYDECK_URLS.meetingRoom4,
    availability: {
      total: 1,
      available: 1,
      status: {
        fr: "70€ HT/h · 220€ ½j · 380€ jour",
        en: "€70/hr · €220 ½d · €380 day",
        es: "70€/h · 220€ ½d · 380€ día"
      },
      badgeClass: "bg-teal-100 text-teal-800 border-teal-300"
    },
    image: "/images/tourny/shared/chill-lounge-1.png",
    features: {
      fr: [
        "220€ HT la demi-journée / 380€ HT la journée · ou 70€ HT par heure",
        "Capacité jusqu'à 10 participants en format créatif",
        "Grand écran de présentation & paperboard sur roulettes",
        "Canapés cuir, lumière naturelle & ambiance feutrée"
      ],
      en: [
        "€220 excl. VAT ½-day / €380 full day · or €70 excl. VAT/hr",
        "Seats up to 10 people in a warm, creative lounge setup",
        "Large mobile presentation screen & flipchart included",
        "Leather seating, natural light & acoustic comfort"
      ],
      es: [
        "220€ ½ día / 380€ día entero · o 70€ + IVA por hora",
        "Capacidad para 10 personas en formato creativo",
        "Gran pantalla móvil y pizarra para talleres",
        "Sofás de cuero y abundante luz natural"
      ]
    },
    highlight: {
      fr: "Un format salon prestige pour vos ateliers créatifs, comités ou réunions informelles jusqu'à 10 personnes.",
      en: "A prestigious lounge boardroom setting for creative workshops, offsites, and client discussions up to 10 guests.",
      es: "Un salón acogedor ideal para talleres creativos y reuniones hasta 10 personas."
    },
    description: {
      fr: "Espace modulable d'exception équipé d'un écran sur roulettes et d'assises lounge, réservable à l'heure (70€ HT/h), demi-journée (220€ HT) ou journée (380€ HT).",
      en: "Versatile lounge-style meeting suite with mobile display and leather seating: €70/hr, €220 half-day, or €380 full day excl. VAT via Tydeck.",
      es: "Sala tipo lounge equipada con pantalla móvil y sofás confortables: 70€/h, 220€ media jornada o 380€ día completo en Tydeck."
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
  details?: { fr: string[]; en: string[]; es: string[] };
}

export const BUILDING_STATS: BuildingStat[] = [
  {
    number: "30+",
    label: {
      fr: "Postes en open space",
      en: "Open-space desks",
      es: "Puestos en open space"
    },
    detail: {
      fr: "250€ HT/mois · 10€ ½j · 20€ jour · 180€ (10j)",
      en: "€250/mo · €10 ½d · €20 day · €180 (10d)",
      es: "250€/mes · 10€ ½d · 20€ día · 180€ (10d)"
    },
    details: {
      fr: [
        "250€ HT par mois",
        "10€ HT la demi-journée",
        "20€ HT la journée",
        "180€ HT les 10 journées"
      ],
      en: [
        "€250 excl. VAT per month",
        "€10 excl. VAT half-day",
        "€20 excl. VAT full day",
        "€180 excl. VAT for 10 days"
      ],
      es: [
        "250€ + IVA al mes",
        "10€ + IVA media jornada",
        "20€ + IVA jornada completa",
        "180€ + IVA por 10 días"
      ]
    }
  },
  {
    number: "4",
    label: {
      fr: "Salles de réunion",
      en: "Meeting rooms",
      es: "Salas de reuniones"
    },
    detail: {
      fr: "À partir de 35€ HT/h · 120€ ½j · 200€ journée",
      en: "From €35/hr · €120 ½d · €200 full day",
      es: "Desde 35€/h · 120€ ½d · 200€ día"
    },
    details: {
      fr: [
        "À partir de 35€ HT de l'heure",
        "120€ la demi-journée",
        "200€ la journée complète"
      ],
      en: [
        "From €35 excl. VAT per hour",
        "€120 excl. VAT half-day",
        "€200 excl. VAT full day"
      ],
      es: [
        "Desde 35€ + IVA por hora",
        "120€ + IVA media jornada",
        "200€ + IVA jornada completa"
      ]
    }
  },
  {
    number: "15+",
    label: {
      fr: "Bureaux privatifs",
      en: "Private offices",
      es: "Oficinas privadas"
    },
    detail: {
      fr: "Sur devis, visites sur rendez-vous",
      en: "Pricing on request, tours by appointment",
      es: "Bajo presupuesto, visitas con cita previa"
    },
    details: {
      fr: [
        "Sur devis, visites sur rendez-vous"
      ],
      en: [
        "On request, visits by appointment"
      ],
      es: [
        "Bajo consulta, visitas con cita"
      ]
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
      fr: "3 cuisines, salon chill & salle de sport",
      en: "3 kitchens, chill lounge & gym",
      es: "3 cocinas, zona chill y gimnasio"
    },
    details: {
      fr: [
        "3 cuisines, salon chill & salle de sport"
      ],
      en: [
        "3 kitchens, chill lounge & gym"
      ],
      es: [
        "3 cocinas, zona chill y gimnasio"
      ]
    }
  }
];
