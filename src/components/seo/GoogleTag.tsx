import React from "react";
import Script from "next/script";
import { SeoSettings } from "@/lib/settingsStore";
import CustomScriptsExecutor from "./CustomScriptsExecutor";

export function parseGoogleSiteVerificationToken(raw: string | undefined): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";
  // Check if user pasted a <meta ... content="..." ...> tag
  const match = trimmed.match(/content\s*=\s*["']([^"']+)["']/i);
  if (match && match[1]) {
    return match[1].trim();
  }
  // If user pasted something with angle brackets like <meta ...>, strip tags
  const cleaned = trimmed.replace(/<[^>]*>/g, "").trim();
  return cleaned;
}

interface GoogleTagHeadProps {
  seo: SeoSettings;
}

export function GoogleTagHead({ seo }: GoogleTagHeadProps) {
  const {
    googleTagId,
    googleTagEnabled,
    googleAnalyticsId
  } = seo;

  const primaryId = (googleTagId || "").trim();
  const secondaryId = (googleAnalyticsId || "").trim();

  const isPrimaryGtm = primaryId.toUpperCase().startsWith("GTM-");

  return (
    <>
      {/* 1. Primary Google Tag (gtm.js for GTM container OR gtag.js for GA4) */}
      {googleTagEnabled && primaryId && (
        <>
          {isPrimaryGtm ? (
            <>
              <Script
                id="google-tag-manager-src"
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(
                  primaryId
                )}`}
              />
              <Script
                id="google-tag-manager-init"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                  __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
                  `.trim()
                }}
              />
            </>
          ) : (
            <>
              <Script
                id="google-gtag-src"
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
                  primaryId
                )}`}
              />
              <Script
                id="google-gtag-init"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                  __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${primaryId}');
                  `.trim()
                }}
              />
            </>
          )}
        </>
      )}

      {/* 2. Secondary Google Analytics 4 (GA4) stream ID if distinct from primary tag */}
      {googleTagEnabled && secondaryId && secondaryId !== primaryId && (
        <>
          <Script
            id="google-secondary-analytics-src"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
              secondaryId
            )}`}
          />
          <Script
            id="google-secondary-analytics-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${secondaryId}');
              `.trim()
            }}
          />
        </>
      )}
    </>
  );
}

interface GoogleTagBodyProps {
  seo: SeoSettings;
}

export function GoogleTagBody({ seo }: GoogleTagBodyProps) {
  const { googleTagId, googleTagEnabled, customHeadCode, customBodyCode } = seo;

  const isGtm = googleTagId && googleTagId.trim().toUpperCase().startsWith("GTM-");

  return (
    <>
      {/* Google Tag Manager (noscript fallback container for JS-disabled browsers/bots) */}
      {googleTagEnabled && isGtm && (
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(
              googleTagId.trim()
            )}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      )}

      {/* Dynamic & Executable Custom Scripts Runner (Head & Body code injection) */}
      <CustomScriptsExecutor
        customHeadCode={customHeadCode}
        customBodyCode={customBodyCode}
      />
    </>
  );
}
