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

const ICON_MAP: Record<
  ServiceItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Building2,
  Users,
  Megaphone,
  Sparkles,
  ConciergeBell,
  Layers,
};

interface ServicesGridProps {
  selectedService: string | null;
  onSelectService?: (serviceTitle: string) => void;
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export default function ServicesGrid({
  selectedService,
  onSelectService,
  onSelectServiceForQuote,
}: ServicesGridProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-newsprint-crinkle py-16 sm:py-24 border-b border-[#B8B9C0]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8B9C0]/60 bg-[#F7F7F9]/95 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2B3278] shadow-2xs">
              Our Core Services
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#1A1533] sm:text-5xl leading-[1.08]">
              End-to-End Event &amp;{" "}
              <span className="italic text-[#1F7F8B] font-semibold">
                Manpower Pillars
              </span>
            </h2>
            <p className="mt-3 text-base md:text-[17px] leading-relaxed font-normal text-[#1A1533]/90">
              Six integrated capabilities built to deliver seamless execution
              from executive summits and retail activations to VIP hospitality
              and private celebrations.
            </p>
          </div>
          <p className="text-sm font-semibold text-[#2B3278]">
            Select any service below to pre-fill your quote request.
          </p>
        </div>

        {/* 6 Numbered Cards Grid (01-06) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const isSelected = selectedService === service.title;

            return (
              <div
                key={service.id}
                onClick={() => onSelectService?.(service.title)}
                className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                  isSelected
                    ? "border-[#56C5C5] bg-[#F7F7F9] shadow-lg ring-2 ring-[#56C5C5]/60"
                    : "border-[#B8B9C0]/60 bg-[#F7F7F9]/95 shadow-md hover:border-[#6A4C9C]/50 hover:bg-[#F7F7F9]"
                }`}
              >
                <div>
                  {/* Top Row: Icon + Numbered Badge */}
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${
                        isSelected
                          ? "bg-brand-gradient text-white shadow-sm"
                          : "bg-[#E5E2F3] text-[#2B3278] group-hover:bg-brand-gradient group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-full bg-brand-gradient px-3 tabular-nums text-xs font-bold tracking-wider text-white shadow-xs">
                      {service.number}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display mt-6 text-2xl font-bold tracking-tight text-[#1A1533]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm md:text-[15px] leading-relaxed font-normal text-[#1A1533]/85">
                    {service.description}
                  </p>

                  {/* Highlights List */}
                  <ul className="mt-5 space-y-2 border-t border-[#B8B9C0]/45 pt-4">
                    {service.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-xs font-semibold text-[#1A1533]/85"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#4BB5C1]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Action */}
                <div className="mt-6 flex items-center justify-between pt-4 border-t border-[#B8B9C0]/45">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6A4C9C]">
                    Pillar {service.number}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectServiceForQuote(service.title);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#56C5C5] text-[#261E47]"
                        : "bg-[#E5E2F3] text-[#2B3278] group-hover:bg-brand-gradient group-hover:text-white"
                    }`}
                  >
                    {isSelected ? "Selected for Quote" : "Request Quote"}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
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
