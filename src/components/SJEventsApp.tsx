"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutVisionMission from "@/components/AboutVisionMission";
import ServicesGrid from "@/components/ServicesGrid";
import PortfolioShowcase from "@/components/PortfolioShowcase";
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

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setSubmittedProposal(null);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6FB] text-[#261E47]">
      <Navbar />
      <main className="flex-1">
        <Hero
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
        <AboutVisionMission />
        <ServicesGrid
          selectedService={selectedService}
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />
        <AchievementsShowcase />
        <ClientsShowcase />
        <PortfolioShowcase
          onSelectServiceForQuote={handleSelectServiceForQuote}
        />
        <ContactProposal
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          submitted={submittedProposal}
          onSubmittedChange={setSubmittedProposal}
        />
      </main>
      <Footer />

      {/* Floating WhatsApp Quick-Inquiry Button */}
      <a
        href="https://wa.me/?text=Hello%20SJ%20Events%2C%20I%20would%20like%20to%20enquire%20about%20event%20management%20and%20manpower%20solutions."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Quick WhatsApp Inquiry"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-900/25 ring-2 ring-white/80 transition-all duration-200 hover:bg-[#20bd5a] hover:-translate-y-0.5 active:translate-y-0"
      >
        <MessageCircle className="h-5 w-5 fill-white/15" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
