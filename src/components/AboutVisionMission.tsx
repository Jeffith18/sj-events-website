"use client";

import React, { useState } from "react";
import {
  Compass,
  Target,
  MapPin,
  CheckCircle2,
  Building,
  Shield,
  Handshake,
} from "lucide-react";
import { ABOUT_COPY, VISION_MISSION } from "@/data/sjEventsData";

export default function AboutVisionMission() {
  const [activeFocus, setActiveFocus] = useState<"vision" | "mission">("vision");

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-newsprint-crinkle py-16 sm:py-24 border-b border-[#B8B9C0]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* About Us Row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B8B9C0]/60 bg-[#F7F7F9]/95 backdrop-blur-xs px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2B3278] shadow-2xs">
              <Building className="h-3.5 w-3.5 text-[#6A4C9C]" />
              {ABOUT_COPY.eyebrow}
            </div>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#1A1533] sm:text-5xl leading-[1.08]">
              {ABOUT_COPY.headingPrefix}{" "}
              <span className="italic text-[#1F7F8B] font-semibold">
                {ABOUT_COPY.headingHighlight}
              </span>
            </h2>
            {ABOUT_COPY.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`${
                  index === 0 ? "mt-5" : "mt-4"
                } text-base md:text-[17px] leading-relaxed font-normal text-[#1A1533]/90`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Regional Coverage & Capabilities Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#B8B9C0]/60 bg-[#F7F7F9]/95 backdrop-blur-md p-6 sm:p-8 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
              <div className="border-b border-[#B8B9C0]/45 pb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#6A4C9C]">
                  Regional Footprint
                </span>
                <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#1A1533]">
                  Built in Chennai. Trusted Across{" "}
                  <span className="italic text-[#1F7F8B]">South India.</span>
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl bg-white/90 backdrop-blur-xs p-3.5 border border-[#B8B9C0]/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-tight text-[#1A1533]">
                      Headquarters — Chennai, Tamil Nadu
                    </h4>
                    <p className="mt-0.5 text-xs md:text-sm leading-relaxed font-normal text-[#1A1533]/80">
                      Central hub for talent mobilization, supervisor briefing,
                      and rapid statewide deployment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-white/90 p-3.5 border border-[#B8B9C0]/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#56C5C5]/20 text-[#2B3278]">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-tight text-[#1A1533]">
                      Tamil Nadu, Kerala &amp; Karnataka
                    </h4>
                    <p className="mt-0.5 text-xs md:text-sm leading-relaxed font-normal text-[#1A1533]/80">
                      Consistent event production and manpower quality across
                      major South Indian cities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-white/90 p-3.5 border border-[#B8B9C0]/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#56C5C5]/20 text-[#2B3278]">
                    <Handshake className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold tracking-tight text-[#1A1533]">
                      Corporate, Academic &amp; Govt Projects
                    </h4>
                    <p className="mt-0.5 text-xs md:text-sm leading-relaxed font-normal text-[#1A1533]/80">
                      Proven across weddings, corporate conferences, national
                      exams, and State &amp; Central Government initiatives.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Interactive Two-Column Feature */}
        <div id="vision-mission" className="scroll-mt-24 mt-16 sm:mt-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#2B3278]">
                Purpose &amp; Direction
              </span>
              <h3 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-[#1A1533] sm:text-4xl">
                Our Vision &amp;{" "}
                <span className="italic text-[#1F7F8B] font-semibold">
                  Mission
                </span>
              </h3>
            </div>

            {/* Interactive Toggle Pills */}
            <div
              className="inline-flex rounded-2xl border border-[#B8B9C0]/60 bg-[#F7F7F9]/95 p-1 shadow-sm self-start sm:self-auto"
              role="tablist"
              aria-label="Highlight Vision or Mission"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeFocus === "vision"}
                onClick={() => setActiveFocus("vision")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeFocus === "vision"
                    ? "bg-[#56C5C5] text-[#1A1533] shadow-xs"
                    : "text-[#1A1533]/70 hover:text-[#1A1533]"
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                Our Vision
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeFocus === "mission"}
                onClick={() => setActiveFocus("mission")}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeFocus === "mission"
                    ? "bg-[#56C5C5] text-[#1A1533] shadow-xs"
                    : "text-[#1A1533]/70 hover:text-[#1A1533]"
                }`}
              >
                <Target className="h-3.5 w-3.5" />
                Our Mission
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Vision Card */}
            <div
              onClick={() => setActiveFocus("vision")}
              onMouseEnter={() => setActiveFocus("vision")}
              className={`group cursor-pointer rounded-2xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                activeFocus === "vision"
                  ? "bg-twilight-network text-white border border-white/15 backdrop-blur-md ring-2 ring-[#56C5C5] shadow-xl -translate-y-1"
                  : "bg-[#F7F7F9]/95 backdrop-blur-md text-[#1A1533] border border-[#B8B9C0]/60 shadow-md hover:border-[#6A4C9C]/60"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    activeFocus === "vision"
                      ? "bg-[#56C5C5] text-[#1A1533]"
                      : "bg-white text-[#2B3278] ring-1 ring-[#B8B9C0]/60"
                  }`}
                >
                  <Compass className="h-6 w-6" />
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    activeFocus === "vision"
                      ? "bg-white/10 text-[#56C5C5] border border-white/15"
                      : "bg-white text-[#6A4C9C] border border-[#B8B9C0]/50"
                  }`}
                >
                  {VISION_MISSION.vision.tagline}
                </span>
              </div>

              <h4 className="font-display mt-6 text-3xl font-bold tracking-tight">
                {VISION_MISSION.vision.title}
              </h4>
              <p
                className={`mt-3 text-base md:text-[17px] leading-relaxed font-normal ${
                  activeFocus === "vision"
                    ? "text-white/85"
                    : "text-[#1A1533]/85"
                }`}
              >
                {VISION_MISSION.vision.statement}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 pt-5 border-t border-current/10">
                {VISION_MISSION.vision.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                      activeFocus === "vision"
                        ? "bg-white/10 text-[#ECE9F6] border border-white/10"
                        : "bg-white text-[#1A1533] border border-[#B8B9C0]/45"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#56C5C5]" />
                    {pillar}
                  </span>
                ))}
              </div>
            </div>

            {/* Mission Card */}
            <div
              onClick={() => setActiveFocus("mission")}
              onMouseEnter={() => setActiveFocus("mission")}
              className={`group cursor-pointer rounded-2xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                activeFocus === "mission"
                  ? "bg-twilight-network text-white border border-white/15 backdrop-blur-md ring-2 ring-[#56C5C5] shadow-xl -translate-y-1"
                  : "bg-[#F7F7F9]/95 backdrop-blur-md text-[#1A1533] border border-[#B8B9C0]/60 shadow-md hover:border-[#6A4C9C]/60"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    activeFocus === "mission"
                      ? "bg-[#56C5C5] text-[#1A1533]"
                      : "bg-white text-[#2B3278] ring-1 ring-[#B8B9C0]/60"
                  }`}
                >
                  <Target className="h-6 w-6" />
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    activeFocus === "mission"
                      ? "bg-white/10 text-[#56C5C5] border border-white/15"
                      : "bg-white text-[#6A4C9C] border border-[#B8B9C0]/50"
                  }`}
                >
                  {VISION_MISSION.mission.tagline}
                </span>
              </div>

              <h4 className="font-display mt-6 text-3xl font-bold tracking-tight">
                {VISION_MISSION.mission.title}
              </h4>
              <p
                className={`mt-3 text-base md:text-[17px] leading-relaxed font-normal ${
                  activeFocus === "mission"
                    ? "text-white/85"
                    : "text-[#1A1533]/85"
                }`}
              >
                {VISION_MISSION.mission.statement}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 pt-5 border-t border-current/10">
                {VISION_MISSION.mission.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                      activeFocus === "mission"
                        ? "bg-white/10 text-[#ECE9F6] border border-white/10"
                        : "bg-white text-[#1A1533] border border-[#B8B9C0]/45"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#56C5C5]" />
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
