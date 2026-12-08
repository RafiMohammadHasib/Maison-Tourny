export type Language = "fr" | "en" | "es";

export interface LocaleContent {
  nav: {
    brandSubtitle: string;
    spaces: string;
    about: string;
    floorPlan: string;
    parking: string;
    pricing: string;
    location: string;
    faq: string;
    requestVisit: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    district: string;
    description: string;
    ctaExplore: string;
    ctaVisit: string;
    urgentBadge: string;
  };
  manifesto: {
    tag: string;
    heading: string;
    paragraph1: string;
    paragraph2: string;
    quote: string;
    quoteAuthor: string;
    values: {
      title: string;
      desc: string;
    }[];
  };
  spacesSection: {
    tag: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterOffices: string;
    filterOpenSpace: string;
    filterMeeting: string;
    filterCommon: string;
    ctaEnquire: string;
    ctaDetails: string;
    featuresIncluded: string;
    specsLabels: {
      surface: string;
      capacity: string;
      parking: string;
      access: string;
    };
    tourPrompt: string;
  };
  parkingSection: {
    tag: string;
    count: string;
    title: string;
    subtitle: string;
    description: string;
    points: {
      title: string;
      desc: string;
    }[];
    cta: string;
  };
  floorPlanSection: {
    tag: string;
    title: string;
    subtitle: string;
    instructions: string;
    roomTypes: {
      offices: string;
      openSpace: string;
      meeting: string;
      kitchen: string;
      parking: string;
    };
  };
  pricingSection: {
    tag: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    viewContractInfo: string;
    commitmentNote: string;
  };
  locationSection: {
    tag: string;
    title: string;
    address: string;
    neighborhood: string;
    description: string;
    accessTitle: string;
    accessItems: {
      mode: string;
      detail: string;
    }[];
    ctaDirections: string;
  };
  enquiryModal: {
    title: string;
    subtitle: string;
    tabOffice: string;
    tabOpenSpace: string;
    tabMeeting: string;
    fieldOfficeSelect: string;
    fieldWorkstationCount: string;
    fieldWorkstationType: string;
    fieldDate: string;
    fieldSlot: string;
    fieldAttendees: string;
    fieldName: string;
    fieldCompany: string;
    fieldEmail: string;
    fieldPhone: string;
    fieldMessage: string;
    submitOffice: string;
    submitOpenSpace: string;
    submitMeeting: string;
    submitting: string;
    successTitle: string;
    successMessage: string;
    close: string;
  };
  faq: {
    tag: string;
    title: string;
    subtitle: string;
    items: {
      q: string;
      a: string;
    }[];
  };
  footer: {
    brandTagline: string;
    address: string;
    contactHours: string;
    hoursDetail: string;
    rights: string;
    privacy: string;
    legal: string;
    bordeauxSeoText: string;
  };
}

export const CONTENT: Record<Language, LocaleContent> = {
  fr: {
    nav: {
      brandSubtitle: "Coworking",
      spaces: "Espaces",
      about: "À Propos",
      floorPlan: "Plan 3D",
      parking: "Parking",
      pricing: "Tarifs",
      location: "Localisation",
      faq: "FAQ",
      requestVisit: "Visiter",
      contact: "Contact"
    },
    hero: {
      badge: "Coworking & Bureaux Privatifs · Bordeaux Tourny",
      title: "Maison Tourny",
      subtitle: "",
      district: "Quartier Tourny · Bordeaux Centre, 33000 Bordeaux",
      description: "Un hôtel particulier d'exception alliant bureaux privatifs sur mesure, 30 postes open space, 3 salles de réunion et espaces de vie partagés avec salle de sport.",
      ctaExplore: "Explorer les espaces",
      ctaVisit: "Visiter l'immeuble",
      urgentBadge: "30 postes open space (dès 199€ HT/mois) & bureaux privatifs à visiter"
    },
    manifesto: {
      tag: "Notre Philosophie",
      heading: "Un hôtel particulier d'exception pensé pour travailler et se retrouver.",
      paragraph1: "En plein cœur du quartier prestigieux de Tourny à Bordeaux, Maison Tourny réunit l'élégance d'une façade historique et d'un grand escalier monumental en pierre avec des espaces de travail lumineux et chaleureux.",
      paragraph2: "Bureaux privatifs fermés sur demande, vaste open space de 30 postes, 3 salles de réunion équipées, multiples cuisines conviviales, salons chill et salle de sport privée accessible à tous les membres.",
      quote: "Un lieu complet où patrimoine bordelais, confort quotidien et flexibilité se rencontrent.",
      quoteAuthor: "L'équipe Maison Tourny",
      values: [
        {
          title: "Patrimoine & Escalier Monumental",
          desc: "Une adresse emblématique avec façade en pierre bordelaise, grand hall d'accueil et escalier d'époque spectaculaire."
        },
        {
          title: "Cuisines, Salons Chill & Salle de Sport",
          desc: "Tous les résidents bénéficient librement des cuisines équipées, salons détente baignés de lumière et du studio de sport."
        },
        {
          title: "Flexibilité & Services Clés en Main",
          desc: "Réservation Tydeck pour les salles de réunion et journées open space ; demande directe sur le site pour vos bureaux privatifs et postes à l'année."
        }
      ]
    },
    spacesSection: {
      tag: "Collection d'Espaces",
      title: "Des espaces pensés pour chaque rythme de travail",
      subtitle: "Bureaux privatifs sur mesure, 30 postes en open space, 3 salles de réunion et espaces partagés (cuisines, salons chill, salle de sport) accessibles à tout l'immeuble.",
      filterAll: "Tous les espaces",
      filterOffices: "Bureaux privatifs",
      filterOpenSpace: "Open space (30 postes)",
      filterMeeting: "Salles de réunion",
      filterCommon: "Espaces partagés",
      ctaEnquire: "Planifier une visite",
      ctaDetails: "Découvrir l'espace",
      featuresIncluded: "Prestations & services inclus :",
      specsLabels: {
        surface: "Configuration",
        capacity: "Capacité",
        parking: "Équipements",
        access: "Disponibilité & Accès"
      },
      tourPrompt: "Planifier une visite"
    },
    parkingSection: {
      tag: "Atout Majeur & Exclusif",
      count: "9",
      title: "Places de parking privées au 48 rue Calvé",
      subtitle: "Le confort inestimable d'arriver au bureau l'esprit libre, sans jamais chercher où se garer dans Bordeaux.",
      description: "Dans le quartier historique de Fondaudège où le stationnement sur voirie est saturé et contraignant, Maison Tourny dispose d'une cour intérieure close et pavée dotée de 9 emplacements réservés avec portail automatique et bornes de recharge.",
      points: [
        {
          title: "Accès immédiat sécurisé",
          desc: "Ouverture automatique par télécommande ou smartphone, cour sécurisée 24h/24."
        },
        {
          title: "Bornes de recharge électrique",
          desc: "Rechargez votre véhicule hybride ou 100% électrique pendant vos heures de travail."
        },
        {
          title: "Idéal pour recevoir vos clients",
          desc: "Offrez à vos partenaires et clients un accueil de premier ordre avec stationnement garanti."
        },
        {
          title: "Abri vélos & mobilités douces",
          desc: "Espace protégé pour vélos, vélos cargo et trottinettes électriques."
        }
      ],
      cta: "Réserver un bureau avec place de parking"
    },
    floorPlanSection: {
      tag: "Visite Interactive",
      title: "Plan architectural interactif",
      subtitle: "Explorez la configuration des lieux : survolez les zones pour révéler leur superficie, capacité et statut d'occupation.",
      instructions: "Survolez une pièce pour afficher ses spécifications · Cliquez pour formuler une demande de visite",
      roomTypes: {
        offices: "Bureaux privatifs",
        openSpace: "Open spaces calmes",
        meeting: "Grande salle de réunion",
        kitchen: "Cuisine & phonebox",
        parking: "Cour parking (9 places)"
      }
    },
    pricingSection: {
      tag: "Tarifs & Formules",
      title: "Des formules claires et modulables",
      subtitle: "Journées open space et salles de réunion réservables via Tydeck. Bureaux privatifs et postes à l'année sur demande directe via notre formulaire.",
      disclaimer: "Tous les tarifs affichés sont indiqués Hors Taxes (HT). Accès aux cuisines, salons chill et salle de sport inclus pour tous.",
      viewContractInfo: "Bureaux privatifs : tarification sur mesure selon la taille de votre équipe et vos besoins.",
      commitmentNote: "L'ensemble des membres de l'immeuble profite librement des cuisines, espaces chill et de la salle de sport."
    },
    locationSection: {
      tag: "Emplacement Privilégié",
      title: "Au cœur de Bordeaux Tourny",
      address: "Quartier Tourny · Bordeaux Centre, 33000 Bordeaux",
      neighborhood: "Place Tourny · Cours de l'Intendance · Triangle d'Or",
      description: "Une façade historique emblématique en plein centre de Bordeaux, à deux pas de la Place Tourny, du Grand Théâtre et du Cours de l'Intendance. Accessibilité immédiate par les lignes de tramway B, C et D.",
      accessTitle: "Comment venir à Maison Tourny :",
      accessItems: [
        {
          mode: "Tramways Lignes B, C & D",
          detail: "Stations Quinconces, Grand Théâtre et Gambetta à quelques minutes à pied (accès direct Gare Saint-Jean)."
        },
        {
          mode: "Quartier Tourny & Triangle d'Or",
          detail: "Adresse centrale prestigieuse au cœur des rues commerçantes, restaurants et parkings publics Tourny / Grands Hommes."
        },
        {
          mode: "Vélos & Mobilités Douces",
          detail: "Pistes cyclables et stations V3 Place Tourny / Allées de Tourny à proximité immédiate."
        },
        {
          mode: "Vie de Quartier & Services",
          detail: "Boulangeries, brasseries bordelaises, boutiques et commerces au pied de l'immeuble, plus cuisines, chill & sport sur place."
        }
      ],
      ctaDirections: "Ouvrir dans Google Maps"
    },
    enquiryModal: {
      title: "Planifier une visite de Maison Tourny",
      subtitle: "Indiquez l'espace qui vous intéresse, votre budget et la taille de votre équipe pour organiser votre visite.",
      tabOffice: "Bureaux Privatifs",
      tabOpenSpace: "Open Space",
      tabMeeting: "Salles de Réunion",
      fieldOfficeSelect: "Je souhaite visiter",
      fieldWorkstationCount: "Taille de mon équipe",
      fieldWorkstationType: "Formule souhaitée",
      fieldDate: "Date souhaitée",
      fieldSlot: "Créneau horaire",
      fieldAttendees: "Taille de mon équipe",
      fieldName: "Nom et Prénom",
      fieldCompany: "Entreprise / Activité",
      fieldEmail: "Adresse email professionnelle",
      fieldPhone: "Numéro de téléphone",
      fieldMessage: "Votre message ou besoins particuliers",
      submitOffice: "Demander une visite",
      submitOpenSpace: "Demander une visite",
      submitMeeting: "Demander une visite",
      submitting: "Envoi en cours...",
      successTitle: "Demande de visite enregistrée !",
      successMessage: "Merci pour votre intérêt pour Maison Tourny. Votre demande a bien été transmise à notre équipe qui vous recontactera très rapidement par téléphone.",
      close: "Fermer"
    },
    faq: {
      tag: "Questions Fréquentes",
      title: "Tout ce que vous devez savoir sur Maison Tourny",
      subtitle: "Bureaux privatifs sur mesure, 30 postes en open space, salles de réunion et espaces communs : nos réponses ici.",
      items: [
        {
          q: "Quels sont les tarifs des postes en open space (30 postes au total) ?",
          a: "L'open space compte 30 postes au total : 199€ HT/mois pour les 10 premiers postes, puis 250€ HT/mois pour les 20 suivants (demande directe sur notre site). Les réservations à la demi-journée (10€ HT) ou à la journée (20€ HT) s'effectuent directement sur Tydeck."
        },
        {
          q: "Quels sont les tarifs des 3 salles de réunion ?",
          a: "Nous proposons 2 petites salles de réunion à 120€ HT la demi-journée / 200€ HT la journée complète, ainsi qu'une grande salle de réunion (avec table en bois massif) à 150€ HT la demi-journée / 220€ HT la journée complète. La réservation s'effectue directement via Tydeck."
        },
        {
          q: "Comment connaître le tarif des bureaux privatifs ?",
          a: "Les tarifs des bureaux privatifs sont communiqués sur demande en fonction des besoins et de la taille de votre équipe. Cliquez sur « Planifier une visite » pour découvrir les bureaux disponibles et obtenir une proposition sur mesure."
        },
        {
          q: "Qui a accès aux cuisines, aux espaces chill et à la salle de sport ?",
          a: "L'ensemble des équipements partagés — cuisines équipées, salons détente (chill-out lounges) et salle de sport privée — est accessible librement à toutes les personnes travaillant dans l'immeuble."
        }
      ]
    },
    footer: {
      brandTagline: "Bureaux privatifs d'exception, open space 30 postes, salles de réunion, salons chill & salle de sport au cœur de Bordeaux Tourny.",
      address: "Quartier Tourny · 33000 Bordeaux, France",
      contactHours: "Visites sur rendez-vous · Réservations Open Space & Réunions sur Tydeck",
      hoursDetail: "Accès membres 24h/24 & 7j/7 · Cuisines, espaces chill & salle de sport inclus.",
      rights: "Tous droits réservés. Maison Tourny Bordeaux.",
      privacy: "Politique de confidentialité",
      legal: "Mentions légales",
      bordeauxSeoText: "Coworking Bordeaux Tourny · Bureaux privatifs Bordeaux Centre · Open space 30 postes Bordeaux · Location salle de réunion Bordeaux · Espace travail avec salle de sport Bordeaux."
    }
  },
  en: {
    nav: {
      brandSubtitle: "Coworking",
      spaces: "Spaces",
      about: "About Us",
      floorPlan: "3D Plan",
      parking: "Parking",
      pricing: "Rates",
      location: "Location",
      faq: "FAQ",
      requestVisit: "Book a Visit",
      contact: "Contact"
    },
    hero: {
      badge: "High-end Coworking & Private Offices · Bordeaux Tourny",
      title: "Maison Tourny",
      subtitle: "",
      district: "Tourny District · Central Bordeaux, 33000 France",
      description: "An iconic Bordeaux building combining bespoke private offices, 30 open-space desks, 3 meeting rooms, and shared kitchens, chill-out lounges & a private gym.",
      ctaExplore: "Explore Spaces",
      ctaVisit: "Book a Visit",
      urgentBadge: "30 open-space desks (from €199 excl. VAT/mo) & private offices"
    },
    manifesto: {
      tag: "Our Vision",
      heading: "A historic Bordeaux sanctuary built for work, focus, and daily wellbeing.",
      paragraph1: "Nestled in the heart of Bordeaux's prestigious Tourny district, Maison Tourny pairs a grand architectural façade and sculptural stone staircase with bright, thoughtfully designed workspaces.",
      paragraph2: "Choose tailored private offices on request, 30 ergonomic open-space desks, or 3 fully equipped meeting rooms—all with complimentary access to our shared kitchens, sunlit chill-out lounges, and private on-site gym.",
      quote: "Heritage architecture meets flexible modern workspace and shared lifestyle amenities.",
      quoteAuthor: "Maison Tourny Team",
      values: [
        {
          title: "Architectural Façade & Grand Staircase",
          desc: "An iconic historic building showcasing Bordeaux dressed stone, sculpted railings, and welcoming entrance halls."
        },
        {
          title: "Kitchens, Chill Lounge & Private Gym",
          desc: "Accessible to everyone in the building: sunlit dining kitchens, relaxing chill-out rooms, and a complete fitness studio."
        },
        {
          title: "Seamless Tydeck Booking & Direct Tours",
          desc: "Tydeck booking for meeting rooms and open-space days, plus direct website requests for private offices and year-round open-plan desks."
        }
      ]
    },
    spacesSection: {
      tag: "Curated Workspaces",
      title: "Distinctive workspaces tailored to your rhythm",
      subtitle: "Custom private offices, 30 open-space desks, 3 meeting rooms, plus shared kitchens, chill-out lounges, and a private gym for everyone.",
      filterAll: "All Spaces",
      filterOffices: "Private Offices",
      filterOpenSpace: "Open Space (30 desks)",
      filterMeeting: "Meeting Rooms",
      filterCommon: "Shared Spaces",
      ctaEnquire: "Book a Visit",
      ctaDetails: "Explore This Space",
      featuresIncluded: "Included amenities & access:",
      specsLabels: {
        surface: "Configuration",
        capacity: "Capacity",
        parking: "Amenities",
        access: "Availability & Access"
      },
      tourPrompt: "Book a Visit"
    },
    parkingSection: {
      tag: "Key Competitive Advantage",
      count: "9",
      title: "Private on-site parking spaces at 48 rue Calvé",
      subtitle: "The ultimate luxury of arriving at work seamlessly without ever circling for street parking in Bordeaux.",
      description: "In the sought-after Fondaudège area where central parking is scarce and expensive, Maison Tourny provides an enclosed cobblestone courtyard with 9 dedicated bays, an automated security gate, and electric vehicle chargers.",
      points: [
        {
          title: "Instant Keyfob Access",
          desc: "Automated gate opens smoothly via remote control or mobile app, secured 24/7."
        },
        {
          title: "Electric Vehicle Chargers",
          desc: "Recharge your EV or plug-in hybrid conveniently during work hours."
        },
        {
          title: "Host Clients with Ease",
          desc: "Provide visiting clients and board members with guaranteed premium parking."
        },
        {
          title: "Protected Bicycle Storage",
          desc: "Sheltered bays for city bikes, cargo bikes, and electric scooters."
        }
      ],
      cta: "Enquire About Office & Parking"
    },
    floorPlanSection: {
      tag: "Interactive Tour",
      title: "Interactive 3D Architectural Floor Plan",
      subtitle: "Explore the layout: hover over any zone to view dimensions, capacity, and current availability status.",
      instructions: "Hover over any space for detailed specifications · Click to request a personalized viewing",
      roomTypes: {
        offices: "Private offices",
        openSpace: "Quiet open spaces",
        meeting: "Executive meeting room",
        kitchen: "Kitchen & phonebox",
        parking: "Courtyard parking (9 bays)"
      }
    },
    pricingSection: {
      tag: "Transparent Pricing",
      title: "Flexible plans & tailored office solutions",
      subtitle: "Open-plan day passes and meeting rooms book via Tydeck. Private offices and year-round desks are requested directly via our website form.",
      disclaimer: "All displayed rates are quoted excluding VAT (HT). Shared kitchens, chill-out lounge, and gym included.",
      viewContractInfo: "Private offices: customized pricing based on your exact team size and workspace requirements.",
      commitmentNote: "Every member in the building enjoys complimentary access to all kitchens, chill-out spaces, and our private gym."
    },
    locationSection: {
      tag: "Prime Bordeaux Location",
      title: "At the heart of Bordeaux Tourny",
      address: "Tourny Quarter · Central Bordeaux, 33000 Bordeaux",
      neighborhood: "Place Tourny · Cours de l'Intendance · Golden Triangle",
      description: "An iconic stone building right in the center of Bordeaux, steps away from Place Tourny, Grand Théâtre, and Cours de l'Intendance. Directly served by Tram lines B, C, and D.",
      accessTitle: "How to reach Maison Tourny:",
      accessItems: [
        {
          mode: "Tram Lines B, C & D",
          detail: "Quinconces, Grand Théâtre, and Gambetta tram stops just a short walk away (direct link to Saint-Jean station)."
        },
        {
          mode: "Tourny & Golden Triangle",
          detail: "Prestigious central address surrounded by Bordeaux's finest cafés, restaurants, and Tourny / Grands Hommes public parking."
        },
        {
          mode: "Cycling & Micro-mobility",
          detail: "V3 city bike stations and dedicated bike lanes along Place Tourny & Allées de Tourny."
        },
        {
          mode: "Everyday Amenities",
          detail: "Enjoy artisanal bakeries nearby plus our own on-site kitchens, chill-out lounge, and private fitness studio."
        }
      ],
      ctaDirections: "Open in Google Maps"
    },
    enquiryModal: {
      title: "Book a Visit at Maison Tourny",
      subtitle: "Select the spaces you would like to tour along with your budget, team size, and phone number.",
      tabOffice: "Private Offices",
      tabOpenSpace: "Open-Plan Office",
      tabMeeting: "Meeting Rooms",
      fieldOfficeSelect: "I want to tour",
      fieldWorkstationCount: "My team size",
      fieldWorkstationType: "Membership Plan",
      fieldDate: "Preferred Tour Date",
      fieldSlot: "Time Slot",
      fieldAttendees: "My team size",
      fieldName: "Full Name",
      fieldCompany: "Company / Project",
      fieldEmail: "Professional Email",
      fieldPhone: "Phone Number",
      fieldMessage: "Additional notes or questions",
      submitOffice: "Book a Visit",
      submitOpenSpace: "Book a Visit",
      submitMeeting: "Book a Visit",
      submitting: "Submitting request...",
      successTitle: "Tour request received!",
      successMessage: "Thank you for contacting Maison Tourny. Your request has been sent to our opportunity board and our team will reach out to you shortly.",
      close: "Close"
    },
    faq: {
      tag: "Frequently Asked Questions",
      title: "Everything you need to know about Maison Tourny",
      subtitle: "Private offices on request, 30 open-space desks, 3 meeting rooms, and shared facilities—find answers below.",
      items: [
        {
          q: "How is the 30-desk Open Space priced and booked?",
          a: "We have 30 desks in total: €199 excl. VAT/month for the first 10 desks, and €250 excl. VAT/month for the remaining 20 desks (requested directly via our website form). Flexible half-day (€10 excl. VAT) and full-day (€20 excl. VAT) passes are booked via Tydeck."
        },
        {
          q: "What are the rates for the Meeting Rooms?",
          a: "Our 2 smaller meeting rooms are €120 excl. VAT for half a day and €200 excl. VAT for a full day. Our large wooden-table boardroom is €150 excl. VAT for half a day and €220 excl. VAT for a full day, bookable via Tydeck."
        },
        {
          q: "How does Private Office pricing work?",
          a: "Private office pricing is tailored to each client's specific needs and team size and is provided on request. Click 'Book a Visit' to schedule a tour of our available offices."
        },
        {
          q: "Who can use the kitchens, chill-out lounge, and gym?",
          a: "All shared facilities—including our kitchens, chill-out lounges, and private on-site gym—are accessible to everyone in the building."
        }
      ]
    },
    footer: {
      brandTagline: "Private offices, 30 open-space desks, meeting rooms, chill-out lounges & private gym in central Bordeaux.",
      address: "Tourny Quarter · 33000 Bordeaux, France",
      contactHours: "Private building tours by appointment · Reservations via Tydeck",
      hoursDetail: "24/7 member access · Shared kitchens, chill lounge & gym included.",
      rights: "All rights reserved. Maison Tourny Bordeaux.",
      privacy: "Privacy Policy",
      legal: "Legal Notices",
      bordeauxSeoText: "Coworking Bordeaux Tourny · Private offices central Bordeaux · Open space 30 desks Bordeaux · Meeting room rental Bordeaux · Coworking with gym Bordeaux."
    }
  },
  es: {
    nav: {
      brandSubtitle: "Coworking",
      spaces: "Espacios",
      about: "Sobre Nosotros",
      floorPlan: "Plano 3D",
      parking: "Parking",
      pricing: "Tarifas",
      location: "Ubicación",
      faq: "FAQ",
      requestVisit: "Visitar",
      contact: "Contacto"
    },
    hero: {
      badge: "Oficinas Privadas & Coworking · Burdeos Tourny",
      title: "Maison Tourny",
      subtitle: "",
      district: "Quartier Tourny · Burdeos Centro",
      description: "Oficinas privadas a medida bajo consulta, 30 puestos en open space, salas de reuniones, cocinas, salones chill y gimnasio.",
      ctaExplore: "Explorar los espacios",
      ctaVisit: "Reservar una visita",
      urgentBadge: "Oficinas privadas bajo consulta · Open space desde 199€"
    },
    manifesto: {
      tag: "Nuestra Filosofía",
      heading: "Un palacete histórico con carácter, pensado para trabajar y desconectar.",
      paragraph1: "En el corazón del barrio Tourny de Burdeos, Maison Tourny combina la arquitectura señorial con una gran escalera monumental, una fachada de piedra bordelesa y espacios luminosos.",
      paragraph2: "Todas las personas del edificio disfrutan libremente de cocinas totalmente equipadas, acogedores salones chill-out y un gimnasio privado integrado.",
      quote: "Un entorno profesional, luminoso e inspirador donde cada detalle contribuye a su comodidad diaria.",
      quoteAuthor: "Equipo Maison Tourny",
      values: [
        {
          title: "Escalera Monumental & Fachada",
          desc: "Un edificio emblemático en el corazón de Tourny que impresiona desde el primer instante."
        },
        {
          title: "Cocinas, Chill & Gimnasio",
          desc: "Accesibles para todos los usuarios del edificio: cocinas equipadas, salones chill-out y gimnasio privado."
        },
        {
          title: "Reservas en Tydeck & Visitas",
          desc: "Reserva rápida vía Tydeck para salas de reuniones y días de open space; solicitud directa en la web para oficinas privadas y puestos anuales."
        }
      ]
    },
    spacesSection: {
      tag: "Colección de Espacios",
      title: "Espacios pensados para cada ritmo de trabajo",
      subtitle: "Oficinas privadas a medida, 30 puestos en open space, 4 salas de reuniones y zonas compartidas para todo el edificio.",
      filterAll: "Todos los espacios",
      filterOffices: "Oficinas privadas",
      filterOpenSpace: "Open space (30 puestos)",
      filterMeeting: "Salas de reuniones",
      filterCommon: "Zonas compartidas",
      ctaEnquire: "Reservar una visita",
      ctaDetails: "Descubrir el espacio",
      featuresIncluded: "Servicios y acceso incluidos:",
      specsLabels: {
        surface: "Configuración",
        capacity: "Capacidad",
        parking: "Equipamiento",
        access: "Disponibilidad y Acceso"
      },
      tourPrompt: "Reservar una visita"
    },
    parkingSection: {
      tag: "Ventaja Exclusiva",
      count: "9",
      title: "Plazas de parking privadas en el 48 rue Calvé",
      subtitle: "La tranquilidad de llegar al trabajo sin perder tiempo buscando aparcamiento en Burdeos.",
      description: "En el histórico barrio de Fondaudège, donde el aparcamiento es muy escaso y costoso, Maison Tourny dispone de un patio privado adoquinado con 9 plazas reservadas, puerta automática y cargadores para vehículos eléctricos.",
      points: [
        {
          title: "Acceso automático seguro",
          desc: "Apertura mediante mando o móvil, patio privado vigilado 24h/24."
        },
        {
          title: "Cargadores para coches eléctricos",
          desc: "Recargue su vehículo eléctrico o híbrido cómodamente durante su jornada de trabajo."
        },
        {
          title: "Ideal para recibir a sus clientes",
          desc: "Ofrezca a sus socios y clientes una bienvenida exclusiva con aparcamiento garantizado."
        },
        {
          title: "Zona protegida para bicicletas",
          desc: "Espacio resguardado para bicicletas y patinetes eléctricos en el patio."
        }
      ],
      cta: "Solicitar oficina con plaza de parking"
    },
    floorPlanSection: {
      tag: "Visita Interactiva",
      title: "Plano arquitectónico interactivo en 3D",
      subtitle: "Explore la distribución: pase el cursor por cada zona para consultar superficie, aforo y disponibilidad actual.",
      instructions: "Pase el cursor por cualquier sala para ver especificaciones · Haga clic para solicitar una visita",
      roomTypes: {
        offices: "Oficinas privadas",
        openSpace: "Open space silencioso",
        meeting: "Sala de reuniones ejecutiva",
        kitchen: "Cocina y cabina phonebox",
        parking: "Patio parking (9 plazas)"
      }
    },
    pricingSection: {
      tag: "Transparencia & Confianza",
      title: "Tarifas claras y sin cargos ocultos",
      subtitle: "Todas las modalidades incluyen acceso a zonas comunes, café y bebidas de calidad, fibra óptica de alta velocidad y limpieza diaria.",
      disclaimer: "Todas las tarifas están indicadas sin IVA (HT).",
      viewContractInfo: "Oficinas privadas: compromiso anual preferido para preservar la estabilidad de la comunidad.",
      commitmentNote: "La domiciliación comercial de su sociedad está incluida gratis el primer año con el alquiler de oficina privada."
    },
    locationSection: {
      tag: "Ubicación Privilegiada",
      title: "En el corazón de Burdeos Tourny",
      address: "Quartier Tourny, 33000 Burdeos, Francia",
      neighborhood: "Barrio Tourny / Quinconces",
      description: "Una dirección prestigiosa y céntrica en el corazón del barrio Tourny de Burdeos, a pocos pasos de los tranvías y comercios del Triángulo de Oro. Un edificio de piedra bordelesa restaurado con escalera monumental y todas las comodidades.",
      accessTitle: "Cómo llegar a Maison Tourny:",
      accessItems: [
        {
          mode: "Tranvía B, C y D",
          detail: "Paradas Quinconces, Grand Théâtre y Fondaudège a pocos minutos a pie."
        },
        {
          mode: "Zonas Comunes para Todos",
          detail: "Cocinas equipadas, salones chill-out y gimnasio incluidos para todo el edificio."
        },
        {
          mode: "Bicicletas y Movilidad",
          detail: "Estaciones V3 muy cerca en Place Tourny y Allées de Tourny."
        },
        {
          mode: "Vida de Barrio",
          detail: "Restaurantes, cafeterías y servicios de primer nivel alrededor de Tourny."
        }
      ],
      ctaDirections: "Abrir en Google Maps"
    },
    enquiryModal: {
      title: "Programar una Visita Privada",
      subtitle: "Indíquenos sus necesidades, presupuesto y tamaño de equipo para que Maison Tourny organice su visita.",
      tabOffice: "Oficinas Privadas",
      tabOpenSpace: "Open Space",
      tabMeeting: "Salas de Reuniones",
      fieldOfficeSelect: "Espacio de interés",
      fieldWorkstationCount: "Tamaño de equipo",
      fieldWorkstationType: "Modalidad deseada",
      fieldDate: "Fecha deseada",
      fieldSlot: "Horario preferido",
      fieldAttendees: "Número de participantes",
      fieldName: "Nombre y Apellidos",
      fieldCompany: "Empresa / Actividad",
      fieldEmail: "Correo electrónico profesional",
      fieldPhone: "Número de teléfono",
      fieldMessage: "Mensaje o necesidades específicas",
      submitOffice: "Enviar solicitud de visita",
      submitOpenSpace: "Enviar solicitud de visita",
      submitMeeting: "Enviar solicitud de visita",
      submitting: "Enviando solicitud...",
      successTitle: "¡Solicitud enviada correctamente!",
      successMessage: "Gracias por su interés en Maison Tourny. Hemos recibido su solicitud en nuestro Opportunity Board y le contactaremos muy pronto para organizar su visita.",
      close: "Cerrar"
    },
    faq: {
      tag: "Preguntas Frecuentes",
      title: "Todo sobre Maison Tourny",
      subtitle: "Tarifas del open space y salas de reuniones, despachos privados bajo presupuesto, gimnasio y acceso compartido.",
      items: [
        {
          q: "¿Cómo funcionan las tarifas de las oficinas privadas?",
          a: "Cada oficina privada en Maison Tourny ofrece precios a medida bajo solicitud según sus necesidades y tamaño de equipo. Solicite una visita para recibir una propuesta personalizada."
        },
        {
          q: "¿Cuál es la tarifa del Open Space de 30 puestos?",
          a: "Los 10 primeros puestos cuestan 199€ + IVA/mes y los 20 siguientes 250€ + IVA/mes (solicitud directa en nuestra web). Los pases flexibles de media jornada (10€ + IVA) y jornada completa (20€ + IVA) se reservan vía Tydeck."
        },
        {
          q: "¿Cómo se reservan el Open Space y las Salas de Reuniones?",
          a: "Todas las reservas del open space y de las salas de reuniones se gestionan directamente a través de Tydeck. También puede programar una visita previa."
        },
        {
          q: "¿Qué tarifas tienen las salas de reuniones?",
          a: "Nuestras 2 salas medianas cuestan 120€ + IVA media jornada y 200€ + IVA día completo. La gran sala con mesa de madera cuesta 150€ + IVA media jornada y 220€ + IVA día completo."
        },
        {
          q: "¿Quién puede acceder a las cocinas, el chill-out y el gimnasio?",
          a: "Todos los espacios compartidos (cocinas equipadas, salones chill-out y gimnasio) son accesibles para todas las personas del edificio."
        },
        {
          q: "¿Puedo visitar el edificio antes de reservar?",
          a: "¡Por supuesto! Haga clic en 'Reservar una visita' en cualquier sección para recorrer las oficinas privadas, el open space, las salas de reuniones o todo el edificio."
        }
      ]
    },
    footer: {
      brandTagline: "Oficinas privadas a medida, open space, salas de reuniones y bienestar en el corazón de Burdeos Tourny.",
      address: "Quartier Tourny, 33000 Burdeos, Francia",
      contactHours: "Visitas solo con cita previa",
      hoursDetail: "Cocinas, salones chill y gimnasio accesibles para todo el edificio.",
      rights: "Todos los derechos reservados. Maison Tourny Burdeos.",
      privacy: "Política de privacidad",
      legal: "Aviso legal",
      bordeauxSeoText: "Coworking Burdeos Tourny · Oficinas Privadas Burdeos · Open Space 30 puestos · Alquiler Salas de Reuniones Burdeos · Edificio histórico con gimnasio y salones."
    }
  }
};
