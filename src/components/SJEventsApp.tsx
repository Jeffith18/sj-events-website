"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutVisionMission from "@/components/AboutVisionMission";
import ServicesGrid from "@/components/ServicesGrid";
import AchievementsShowcase from "@/components/AchievementsShowcase";
import ClientsShowcase from "@/components/ClientsShowcase";
import ContactProposal, {
  type ProposalSubmission,
} from "@/components/ContactProposal";
import Footer from "@/components/Footer";
import { SERVICES } from "@/data/sjEventsData";

export default function SJEventsApp() {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );
  const [submittedProposal, setSubmittedProposal] =
    useState<ProposalSubmission | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setSubmittedProposal(null);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutVisionMission />
        <ServicesGrid
          selectedService={selectedService}
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />
        <AchievementsShowcase />
        <ClientsShowcase />
        <ContactProposal
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          submitted={submittedProposal}
          onSubmittedChange={setSubmittedProposal}
        />
      </main>
      <Footer />

      {showBackToTop && (
        <a
          href="#top"
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#0F172A] text-[#F59E0B] shadow-lg ring-1 ring-[#D97706]/50 transition-all duration-200 hover:bg-[#D97706] hover:text-white hover:-translate-y-0.5"
        >
          <ArrowUp className="h-5 w-5" />
        </a>
      )}
    </div>
  );
}
