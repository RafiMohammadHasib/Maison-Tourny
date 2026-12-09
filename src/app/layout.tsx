import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { LanguageProvider } from "@/lib/languageContext";
import {
  getLocalSettings,
  DEFAULT_SEO_SETTINGS
} from "@/lib/settingsStore";
import { GoogleTagHead, GoogleTagBody, parseGoogleSiteVerificationToken } from "@/components/seo/GoogleTag";
import JsonLd from "@/components/seo/JsonLd";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: "#a5aed6",
  width: "device-width",
  initialScale: 1
};

export async function generateMetadata(): Promise<Metadata> {
  const settings = getLocalSettings();
  const seo = settings.settings_seo || DEFAULT_SEO_SETTINGS;

  const canonicalUrl = seo.canonicalUrl || "https://maisontourny.fr";
  const title = seo.metaTitle || "Maison Tourny — Bureaux Privatifs, Coworking & Salle de Sport à Bordeaux";
  const description =
    seo.metaDescription ||
    "Maison Tourny : 15 bureaux privatifs sur mesure, 2 open spaces (30+ postes à 250€ HT/mois), 4 salles de réunion (dès 35€ HT/h), 3 cuisines, espaces chill et salle de sport au 30 Allées de Tourny à Bordeaux.";

  const rawKeywords =
    seo.metaKeywords ||
    "coworking bordeaux tourny, bureaux privatifs bordeaux centre, open space bordeaux, salle de reunion bordeaux, maison tourny, coworking salle de sport bordeaux";
  const keywords = rawKeywords.split(",").map((k) => k.trim()).filter(Boolean);

  const ogTitle = seo.ogTitle || title;
  const ogDescription = seo.ogDescription || description;
  const ogImage = seo.ogImage || "/images/spaces/real-open-space-fixe-4k.jpg";
  const fallbackGsc = "x6PyptfUZpTT1LWFaEJEzgoTPkTt3_4s9j48E-ZJmdI";
  const cleanGscCode =
    parseGoogleSiteVerificationToken(seo.googleSearchConsole) ||
    parseGoogleSiteVerificationToken(seo.customHeadCode) ||
    fallbackGsc;

  return {
    metadataBase: new URL(canonicalUrl),
    title,
    description,
    keywords,
    verification: { google: cleanGscCode },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.png", type: "image/png", sizes: "64x64" },
        { url: "/images/brand/maison-tourny-logo.png", type: "image/png", sizes: "1024x1024" },
        { url: "/icon.svg", type: "image/svg+xml" }
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }]
    },
    manifest: "/site.webmanifest",
    authors: [{ name: "Maison Tourny" }],
    creator: "Maison Tourny",
    publisher: "Maison Tourny",
    formatDetection: {
      email: false,
      address: false,
      telephone: false
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "fr-FR": canonicalUrl,
        "en-US": `${canonicalUrl}/?lang=en`,
        "es-ES": `${canonicalUrl}/?lang=es`
      }
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: "Maison Tourny",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 800,
          alt: "Maison Tourny - Bureaux Privatifs & Coworking Bordeaux Tourny"
        }
      ],
      locale: "fr_FR",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage]
    },
    robots: seo.allowIndexing
      ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1
        }
      }
      : {
        index: false,
        follow: false
      }
  };
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const settings = getLocalSettings();
  const seo = settings.settings_seo || DEFAULT_SEO_SETTINGS;
  const fallbackGsc = "x6PyptfUZpTT1LWFaEJEzgoTPkTt3_4s9j48E-ZJmdI";
  const cleanGscCode =
    parseGoogleSiteVerificationToken(seo.googleSearchConsole) ||
    parseGoogleSiteVerificationToken(seo.customHeadCode) ||
    fallbackGsc;

  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${jakartaSans.variable} font-sans h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head suppressHydrationWarning>
        <meta name="google-site-verification" content={cleanGscCode} />
        <JsonLd />
      </head>
      <body
        className="min-h-full flex flex-col font-sans bg-calve-cream text-calve-charcoal"
        suppressHydrationWarning
      >
        <GoogleTagHead seo={seo} />
        <GoogleTagBody seo={seo} />
        <LanguageProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
