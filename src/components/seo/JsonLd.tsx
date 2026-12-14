import React from "react";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": [
          "LocalBusiness",
          "CoworkingSpace",
          "BusinessCenter",
          "ProfessionalService",
          "ConferenceCenter"
        ],
        "@id": "https://www.maisontourny.fr/#organization",
        "name": "Maison Tourny",
        "alternateName": [
          "MAISON TOURNY",
          "Maison Tourny Bordeaux",
          "Maison Tourny Coworking & Bureaux Privatifs"
        ],
        "url": "https://www.maisontourny.fr",
        "sameAs": [
          "https://www.instagram.com/maisontournybordeaux/"
        ],
        "logo": "https://www.maisontourny.fr/images/brand/maison-tourny-logo.png",
        "image": [
          "https://www.maisontourny.fr/images/tourny/building/facade-front.png",
          "https://www.maisontourny.fr/images/tourny/building/staircase-grand.png",
          "https://www.maisontourny.fr/images/tourny/open-spaces/open-space-1.png",
          "https://www.maisontourny.fr/images/tourny/meeting-rooms/meeting-room-large.png"
        ],
        "description":
          "Un sublime bâtiment du XVIIIe siècle de 900 m² composé de 15 bureaux privatifs sur devis, 2 open spaces (30+ postes), 4 salles de réunion (dès 35€ HT/h), 3 cuisines, salons chill-out et salle de sport au 30 Allées de Tourny à Bordeaux.",
        "email": "contact@maisontourny.fr",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "30 Allées de Tourny",
          "addressLocality": "Bordeaux",
          "postalCode": "33000",
          "addressRegion": "Gironde, Nouvelle-Aquitaine",
          "addressCountry": "FR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 44.8438889,
          "longitude": -0.5766667
        },
        "hasMap": "https://maps.app.goo.gl/cu9M6MCnkcL1XZqQA",
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "08:30",
            "closes": "19:00"
          }
        ],
        "priceRange": "€€",
        "currenciesAccepted": "EUR",
        "paymentAccepted": "Bank Transfer, Credit Card",
        "amenityFeature": [
          {
            "@type": "LocationFeatureSpecification",
            "name": "15 Bureaux privatifs sur mesure (sur demande)",
            "value": true
          },
          {
            "@type": "LocationFeatureSpecification",
            "name": "2 Open spaces 30+ postes (250€ HT mois · 10€/20€ HT pass · 180€ HT 10j)",
            "value": true
          },
          {
            "@type": "LocationFeatureSpecification",
            "name": "4 Salles de réunion équipées (à partir de 35€ HT/h)",
            "value": true
          },
          {
            "@type": "LocationFeatureSpecification",
            "name": "3 Cuisines équipées, salons chill-out & salle de sport sur place",
            "value": true
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.maisontourny.fr/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Quels sont les tarifs des postes en open space chez Maison Tourny ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Maison Tourny propose 2 open spaces de 30+ postes : 250€ HT/mois en abonnement, 10€ HT la demi-journée, 20€ HT la journée complète et 180€ HT le pack de 10 journées."
            }
          },
          {
            "@type": "Question",
            "name": "Quels sont les tarifs des salles de réunion chez Maison Tourny ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nos 4 salles de réunion démarrent à 35€ HT de l'heure : Le Lauréat (120€/200€ HT ou 45€/h), Conquête (120€/200€ HT ou 35€/h), Colère (150€/220€ HT ou 50€/h) et Diamants (220€/380€ HT ou 70€/h)."
            }
          },
          {
            "@type": "Question",
            "name": "Quels espaces partagés sont accessibles dans l'immeuble Maison Tourny ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Toutes les personnes travaillant dans l'immeuble ont librement accès aux cuisines équipées, aux salons chill-out et à la salle de sport privée."
            }
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://www.maisontourny.fr/#website",
        "url": "https://www.maisontourny.fr",
        "name": "Maison Tourny",
        "alternateName": ["MAISON TOURNY", "Maison Tourny Bordeaux"],
        "publisher": {
          "@id": "https://www.maisontourny.fr/#organization"
        },
        "inLanguage": ["fr-FR", "en-US", "es-ES"]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      suppressHydrationWarning
    />
  );
}
