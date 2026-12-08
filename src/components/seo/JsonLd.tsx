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
        "logo": "https://www.maisontourny.fr/images/brand/maison-tourny-logo.png",
        "image": [
          "https://www.maisontourny.fr/images/tourny/building/facade-front.png",
          "https://www.maisontourny.fr/images/tourny/building/staircase-grand.png",
          "https://www.maisontourny.fr/images/tourny/open-spaces/open-space-1.png",
          "https://www.maisontourny.fr/images/tourny/meeting-rooms/meeting-room-large.png"
        ],
        "description":
          "Maison Tourny : bureaux privatifs sur mesure, 30 postes en open space (dès 199€ HT/mois), 3 salles de réunion, cuisines équipées, salons chill-out et salle de sport au cœur de Bordeaux Tourny.",
        "email": "contact@maisontourny.fr",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Bordeaux",
          "postalCode": "33000",
          "addressRegion": "Gironde, Nouvelle-Aquitaine",
          "addressCountry": "FR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 44.8442,
          "longitude": -0.5778
        },
        "hasMap": "https://maps.google.com/?q=Place+Tourny+33000+Bordeaux",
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
            "name": "Bureaux privatifs sur mesure (sur demande)",
            "value": true
          },
          {
            "@type": "LocationFeatureSpecification",
            "name": "Open space 30 postes (199€/250€ HT mois · 10€/20€ HT pass)",
            "value": true
          },
          {
            "@type": "LocationFeatureSpecification",
            "name": "3 Salles de réunion équipées (2 petites & 1 grande table en bois)",
            "value": true
          },
          {
            "@type": "LocationFeatureSpecification",
            "name": "Cuisines équipées, salons chill-out & salle de sport sur place",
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
              "text": "Maison Tourny propose 30 postes en open space : 199€ HT/mois pour les 10 premiers postes, 250€ HT/mois pour les suivants, ainsi que des pass à 10€ HT la demi-journée et 20€ HT la journée complète."
            }
          },
          {
            "@type": "Question",
            "name": "Quels sont les tarifs des salles de réunion chez Maison Tourny ?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "2 petites salles de réunion sont proposées à 120€ HT la demi-journée / 200€ HT la journée, et la grande salle avec table en bois à 150€ HT la demi-journée / 220€ HT la journée."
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
