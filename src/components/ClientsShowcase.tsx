"use client";

import React, { useState, useMemo } from "react";
import { Building2, Filter } from "lucide-react";
import {
  CLIENTS,
  CLIENT_TABS,
  type ClientCategoryTab,
} from "@/data/sjEventsData";

export default function ClientsShowcase() {
  const [activeTab, setActiveTab] = useState<ClientCategoryTab>("All");

  const filteredClients = useMemo(() => {
    if (activeTab === "All") return CLIENTS;
    return CLIENTS.filter((client) => client.category === activeTab);
  }, [activeTab]);

  const countsByTab = useMemo(() => {
    const counts: Record<ClientCategoryTab, number> = {
      All: CLIENTS.length,
      "Academic & Education": 0,
      "Government & Public Sector": 0,
      "Food & Beverage": 0,
      "Construction & Real Estate": 0,
      "Corporate & CSR": 0,
      "Hospitality, Retail & Lifestyle": 0,
    };
    for (const c of CLIENTS) {
      counts[c.category] += 1;
    }
    return counts;
  }, []);

  return (
    <section
      id="clients"
      className="scroll-mt-20 bg-[#F7F6FB] py-16 sm:py-24 border-b border-[#928AC0]/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E5E2F3] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2B3278]">
              <Building2 className="h-3.5 w-3.5 text-[#6A4C9C]" />
              Esteemed Clients
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#261E47] sm:text-4xl">
              Trusted by Leading Brands Across{" "}
              <span className="text-brand-gradient">6 Industry Sectors</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#261E47]/75 sm:text-lg">
              Partnering with top academic institutions, government bodies,
              global IT corporates, FMCG leaders, real estate developers, and
              lifestyle retailers.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-[#ECE9F6] px-3.5 py-2 text-xs font-semibold text-[#261E47]/80">
            <Filter className="h-3.5 w-3.5 text-[#4BB5C1]" />
            Showing{" "}
            <span className="font-mono font-bold text-[#2B3278]">
              {filteredClients.length}
            </span>{" "}
            of {CLIENTS.length} clients
          </div>
        </div>

        {/* Interactive Filter Tabs (Cyan/Mint #56C5C5 active states) */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter clients by industry"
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
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#56C5C5] text-[#261E47] shadow-sm ring-1 ring-[#4BB5C1]"
                    : "bg-[#E5E2F3]/75 text-[#261E47]/80 border border-[#928AC0]/30 hover:border-[#6A4C9C]/50 hover:bg-white"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-lg px-1.5 py-0.5 font-mono text-[11px] ${
                    isActive
                      ? "bg-[#261E47] text-white"
                      : "bg-white/85 text-[#2B3278]"
                  }`}
                >
                  {countsByTab[tab]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Client Logo Showcase Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredClients.map((client) => (
            <div
              key={client.name}
              className="group relative flex items-center gap-3.5 rounded-2xl border border-[#928AC0]/30 bg-white px-4 py-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#56C5C5] hover:shadow-md"
            >
              {/* Brand Emblem Badge */}
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold tracking-wider text-white shadow-xs transition-transform duration-200 group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${client.accentColor} 0%, #2B3278 100%)`,
                }}
              >
                {client.monogram}
              </div>

              <div className="min-w-0 flex-1">
                <div className="text-sm font-extrabold tracking-tight text-[#261E47] group-hover:text-[#2B3278] transition-colors truncate">
                  {client.name}
                </div>
                <div className="mt-0.5 truncate text-[11px] font-semibold text-[#928AC0]">
                  {client.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
