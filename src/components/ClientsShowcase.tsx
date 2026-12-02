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
      Education: 0,
      Government: 0,
      "FMCG & F&B": 0,
      "Corporate & CSR": 0,
      "Real Estate & Retail": 0,
    };
    for (const c of CLIENTS) {
      counts[c.category] += 1;
    }
    return counts;
  }, []);

  return (
    <section
      id="clients"
      className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309]">
              <Building2 className="h-3.5 w-3.5 text-[#D97706]" />
              Esteemed Clients
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Trusted by Leaders Across{" "}
              <span className="text-[#D97706]">6 Core Industries</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              From EdTech pioneers and State &amp; Central Government bodies to
              global IT enterprises, FMCG giants, and luxury retail brands.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Filter className="h-3.5 w-3.5 text-[#D97706]" />
            Showing{" "}
            <span className="font-mono font-bold text-[#0F172A]">
              {filteredClients.length}
            </span>{" "}
            of {CLIENTS.length} esteemed partners
          </div>
        </div>

        {/* Interactive Filter Tabs */}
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
                    ? "bg-[#0F172A] text-white shadow-sm ring-1 ring-[#0F172A]"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#D97706]/60 hover:text-[#0F172A]"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    isActive
                      ? "bg-[#D97706] text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {countsByTab[tab]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean Typographic Client Badges Grid */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredClients.map((client) => (
            <div
              key={client.name}
              className="group flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-white px-4 py-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706]/60 hover:shadow-md"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0F172A]/5 font-mono text-xs font-bold tracking-wider text-[#0F172A] ring-1 ring-slate-200 transition-colors duration-200 group-hover:bg-[#0F172A] group-hover:text-[#F59E0B] group-hover:ring-[#0F172A]">
                {client.monogram}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#0F172A] leading-snug group-hover:text-[#B45309] transition-colors">
                  {client.name}
                </div>
                <div className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                  {client.sectorLabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
