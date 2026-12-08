import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://maisontourny.fr";
  const lastModified = new Date();

  const architecturalImages = [
    `${baseUrl}/images/tourny/building/facade-front.png`,
    `${baseUrl}/images/tourny/building/staircase-grand.png`,
    `${baseUrl}/images/tourny/open-spaces/open-space-1.png`,
    `${baseUrl}/images/tourny/meeting-rooms/meeting-room-large.png`,
    `${baseUrl}/images/tourny/private-offices/office-1.png`,
    `${baseUrl}/images/tourny/private-offices/office-4.png`,
    `${baseUrl}/images/tourny/shared/kitchen-2.png`,
    `${baseUrl}/images/tourny/shared/chill-lounge-1.png`,
    `${baseUrl}/images/tourny/shared/gym-sport.png`
  ];

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          fr: `${baseUrl}/`,
          en: `${baseUrl}/?lang=en`,
          es: `${baseUrl}/?lang=es`
        }
      },
      images: architecturalImages
    },
    {
      url: `${baseUrl}/?lang=en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          fr: `${baseUrl}/`,
          en: `${baseUrl}/?lang=en`,
          es: `${baseUrl}/?lang=es`
        }
      },
      images: [
        `${baseUrl}/images/tourny/building/facade-front.png`,
        `${baseUrl}/images/tourny/building/staircase-grand.png`
      ]
    },
    {
      url: `${baseUrl}/?lang=es`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          fr: `${baseUrl}/`,
          en: `${baseUrl}/?lang=en`,
          es: `${baseUrl}/?lang=es`
        }
      },
      images: [
        `${baseUrl}/images/tourny/building/facade-front.png`,
        `${baseUrl}/images/tourny/building/staircase-grand.png`
      ]
    }
  ];
}
