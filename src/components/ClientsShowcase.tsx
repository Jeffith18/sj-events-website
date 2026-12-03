"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import {
  CLIENTS,
  CLIENT_TABS,
  type ClientCategoryTab,
  type ClientItem,
} from "@/data/sjEventsData";

function ClientLogoCard({ client }: { client: ClientItem }) {
  return (
    <div
      title={client.name}
      className="bg-[#F7F7F9]/95 rounded-xl border border-[#B8B9C0]/60 shadow-md px-6 py-4 flex items-center justify-center h-24 w-44 shrink-0 hover:-translate-y-1 hover:shadow-lg hover:border-[#56C5C5]/60 transition-all duration-300"
    >
      <Image
        src={client.logoSrc}
        alt={client.name}
        width={130}
        height={48}
        unoptimized
        className="object-contain max-h-12 max-w-[130px] w-auto h-auto select-none"
      />
    </div>
  );
}

function MarqueeRow({
  clients,
  trackClass,
}: {
  clients: ClientItem[];
  trackClass: string;
}) {
  return (
    <div className="marquee-row relative overflow-hidden py-1.5">
      {/* Subtle left/right edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#CFD0D4] via-[#CFD0D4]/80 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#CFD0D4] via-[#CFD0D4]/80 to-transparent" />

      <div className={`${trackClass} gap-4 pr-4`}>
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            className="flex shrink-0 items-center gap-4"
            aria-hidden={dupIndex === 1}
          >
            {clients.map((client) => (
              <ClientLogoCard
                key={`${dupIndex}-${client.name}`}
                client={client}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClientsShowcase() {
  const [activeTab, setActiveTab] = useState<ClientCategoryTab>("All");

  const row1 = useMemo(() => CLIENTS.filter((c) => c.row === 1), []);
  const row2 = useMemo(() => CLIENTS.filter((c) => c.row === 2), []);
  const row3 = useMemo(() => CLIENTS.filter((c) => c.row === 3), []);

  const filteredClients = useMemo(() => {
    if (activeTab === "All") return CLIENTS;
    return CLIENTS.filter((client) => client.category === activeTab);
  }, [activeTab]);

  return (
    <section
      id="clients"
      className="scroll-mt-20 bg-newsprint-crinkle pt-16 pb-20 sm:pt-24 sm:pb-24 border-b border-[#B8B9C0]/60 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Subtle Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B8B9C0]/60 bg-[#F7F7F9]/95 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2B3278]">
            <Building2 className="h-3.5 w-3.5 text-[#6A4C9C]" />
            Esteemed Clients
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#1A1533] sm:text-5xl leading-[1.08]">
            Brands That Trust Our{" "}
            <span className="italic text-[#1F7F8B] font-semibold">
              Craft &amp; Precision
            </span>
          </h2>
          <p className="mt-3 text-base md:text-[17px] leading-relaxed font-normal text-[#1A1533]/90">
            Delivering high-trust event management and large-scale manpower
            for premier brands, academic institutions, and government bodies.
          </p>
        </div>

        {/* Subtle Optional Industry Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter client logos by industry"
        >
          {CLIENT_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#56C5C5] text-[#1A1533] shadow-xs ring-1 ring-[#4BB5C1]"
                    : "bg-[#F7F7F9]/95 text-[#1A1533]/80 border border-[#B8B9C0]/60 hover:border-[#6A4C9C]/45 hover:bg-[#F7F7F9]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Row Continuous Infinite Marquee (All) or Filtered Logo Wall */}
      <div className="mt-10">
        {activeTab === "All" ? (
          <div className="mx-auto max-w-[1440px] space-y-4">
            <MarqueeRow clients={row1} trackClass="marquee-track-left" />
            <MarqueeRow clients={row2} trackClass="marquee-track-right" />
            <MarqueeRow clients={row3} trackClass="marquee-track-left-slow" />
          </div>
        ) : (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-4">
              {filteredClients.map((client) => (
                <ClientLogoCard key={client.name} client={client} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
