"use client";

import React, { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import BuildingShowcase from "@/components/sections/BuildingShowcase";
import SpacesSection from "@/components/spaces/SpacesSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import PricingSection from "@/components/sections/PricingSection";
import LocationMap from "@/components/sections/LocationMap";
import Footer from "@/components/layout/Footer";
import EnquiryModal from "@/components/enquiry/EnquiryModal";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollToTop from "@/components/ui/ScrollToTop";

import { Language } from "@/data/content";
import { SpaceItem } from "@/data/spaces";
import { useLanguage } from "@/lib/languageContext";

interface MaisonAppProps {
  initialSpaces?: SpaceItem[];
  initialCmsContent?: { heroBadge?: string; heroBadge_en?: string; heroDesc?: string; heroDesc_en?: string } | null;
}

export default function MaisonApp({ initialSpaces, initialCmsContent }: MaisonAppProps) {
  const { language, setLanguage } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string | null>(null);
  const [enquirySource, setEnquirySource] = useState<string>("Website Enquiry");

  const handleOpenEnquiry = (spaceId?: string, source?: string) => {
    setSelectedSpaceId(spaceId || null);
    setEnquirySource(source || "Website Enquiry");
    setModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setModalOpen(false);
    setSelectedSpaceId(null);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-calve-cream text-calve-charcoal selection:bg-calve-slate selection:text-white [overflow-x:clip]">
      {/* Top Thin Scroll Progress Bar */}
      <ScrollProgress />

      {/* Floating Modern Header Capsule */}
      <Navbar
        language={language as Language}
        onLanguageChange={(l) => setLanguage(l === "en" ? "en" : "fr")}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Architectural Magazine Hero */}
        <Hero language={language} onOpenEnquiry={handleOpenEnquiry} cmsContent={initialCmsContent} />

        {/* Highlighted Architecture (Staircase & Exterior Façade) + Shared Facilities (Kitchens, Chill, Gym) */}
        <BuildingShowcase language={language} onOpenEnquiry={handleOpenEnquiry} />

        {/* Workspaces Showcase */}
        <SpacesSection
          language={language}
          onOpenEnquiry={handleOpenEnquiry}
          initialSpaces={initialSpaces}
        />

        {/* Executive Comparison: Standard Coworking vs Maison Tourny */}
        <ComparisonSection language={language} onOpenEnquiry={handleOpenEnquiry} />

        {/* Transparent Pricing Table */}
        <PricingSection language={language} onOpenEnquiry={handleOpenEnquiry} />

        {/* Location & Bordeaux Tourny District Access */}
        <LocationMap language={language} />
      </main>

      {/* Footer */}
      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* Circular Progress Scroll-To-Top Button */}
      <ScrollToTop language={language} />



      {/* High-Conversion Enquiry / Viewing Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={handleCloseEnquiry}
        language={language}
        initialSpaceId={selectedSpaceId}
        source={enquirySource}
      />
    </div>
  );
}
