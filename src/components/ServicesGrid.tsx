"use client";

import React from "react";
import {
  Building2,
  Users,
  Megaphone,
  Sparkles,
  ConciergeBell,
  Layers,
  ArrowRight,
  Check,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/sjEventsData";

const ICON_MAP: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Building2,
  Users,
  Megaphone,
  Sparkles,
  ConciergeBell,
  Layers,
};

interface ServicesGridProps {
  selectedService: string;
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export default function ServicesGrid({
  selectedService,
  onSelectServiceForQuote,
}: ServicesGridProps) {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309]">
              Our Core Pillars
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Comprehensive Event &amp; Manpower{" "}
              <span className="text-[#D97706]">Solutions</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
              Six specialized capabilities designed to handle everything from
              boardroom launches and high-volume staffing to white-glove VIP
              hospitality and private celebrations.
            </p>
          </div>
          <p className="text-sm font-medium text-slate-500">
            Click any service to pre-fill your proposal inquiry.
          </p>
        </div>

        {/* 6-Card Interactive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const isSelected = selectedService === service.title;

            return (
              <div
                key={service.id}
                className={`group relative flex flex-col justify-between rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                  isSelected
                    ? "border-[#D97706] bg-amber-50/30 shadow-md ring-1 ring-[#D97706]/40"
                    : "border-slate-200 bg-[#F8FAFC]/60 hover:border-[#D97706]/60 hover:bg-white"
                }`}
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-xl transition-all duration-300 ${
                        isSelected
                          ? "bg-[#D97706] text-white shadow-sm"
                          : "bg-[#0F172A] text-[#F59E0B] group-hover:bg-[#D97706] group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-[#D97706] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-[#0F172A]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  {/* Highlights List */}
                  <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Action */}
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-200/60">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    {service.typicalScale}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] transition-colors group-hover:text-[#D97706] cursor-pointer"
                  >
                    {isSelected ? "Selected for Quote" : "Request Quote"}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
