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
import { VISION_MISSION } from "@/data/sjEventsData";

export default function AboutVisionMission() {
  const [activeFocus, setActiveFocus] = useState<"vision" | "mission">("vision");

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* About Us Row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309]">
              <Building className="h-3.5 w-3.5 text-[#D97706]" />
              About SJ Events
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              From Specialized Manpower in Chennai to a{" "}
              <span className="text-[#D97706]">South India Event Powerhouse</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Founded in 2017 in Chennai, SJ Events began as a specialized
              manpower deployment agency built on discipline, accountability, and
              on-ground reliability. Over nine years, we have evolved into a
              full-service event management and manpower powerhouse—delivering
              high-stakes operations for leading corporates, premier academic
              institutions, and State &amp; Central Government projects across
              Tamil Nadu, Kerala, and Karnataka.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether orchestrating a multi-city brand activation, managing 250+
              examination personnel with zero-error compliance, or executing a
              flagship corporate summit, we pair meticulous planning with
              well-trained people on the ground.
            </p>
          </div>

          {/* Regional Coverage & Evolution Highlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
                    Regional Footprint
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#0F172A]">
                    Built in Chennai. Trusted Across South India.
                  </h3>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-[#F59E0B]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      Headquarters — Chennai, Tamil Nadu
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-500 mt-0.5">
                      Central command for talent recruitment, supervisor training,
                      and rapid statewide mobilization.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#D97706] ring-1 ring-amber-200">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      Tri-State Operational Network
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-500 mt-0.5">
                      Seamless multi-location execution across Tamil Nadu, Kerala,
                      and Karnataka with consistent quality standards.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#D97706] ring-1 ring-amber-200">
                    <Handshake className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      Public, Academic &amp; Enterprise Ready
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-500 mt-0.5">
                      Proven track record across Fortune 500 corporates, national
                      testing bodies, and government departments.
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
              <span className="text-xs font-bold uppercase tracking-widest text-[#D97706]">
                Purpose &amp; Direction
              </span>
              <h3 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Our Vision &amp; Mission
              </h3>
            </div>

            {/* Interactive Toggle Pills */}
            <div
              className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs self-start sm:self-auto"
              role="tablist"
              aria-label="Highlight Vision or Mission"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeFocus === "vision"}
                onClick={() => setActiveFocus("vision")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all duration-200 ${
                  activeFocus === "vision"
                    ? "bg-[#0F172A] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                <Compass className="h-3.5 w-3.5 text-[#F59E0B]" />
                Our Vision
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeFocus === "mission"}
                onClick={() => setActiveFocus("mission")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all duration-200 ${
                  activeFocus === "mission"
                    ? "bg-[#0F172A] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                <Target className="h-3.5 w-3.5 text-[#F59E0B]" />
                Our Mission
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Vision Card */}
            <div
              onClick={() => setActiveFocus("vision")}
              onMouseEnter={() => setActiveFocus("vision")}
              className={`group cursor-pointer rounded-2xl p-7 sm:p-8 transition-all duration-300 ${
                activeFocus === "vision"
                  ? "bg-[#0F172A] text-white ring-2 ring-[#D97706] shadow-xl -translate-y-1"
                  : "bg-white text-[#0F172A] border border-slate-200 shadow-xs hover:border-[#D97706]/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    activeFocus === "vision"
                      ? "bg-[#D97706] text-white"
                      : "bg-amber-50 text-[#D97706] ring-1 ring-amber-200"
                  }`}
                >
                  <Compass className="h-6 w-6" />
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    activeFocus === "vision"
                      ? "bg-white/10 text-[#F59E0B]"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {VISION_MISSION.vision.tagline}
                </span>
              </div>

              <h4 className="mt-6 text-2xl font-extrabold tracking-tight">
                {VISION_MISSION.vision.title}
              </h4>
              <p
                className={`mt-3 text-base leading-relaxed ${
                  activeFocus === "vision" ? "text-slate-200" : "text-slate-600"
                }`}
              >
                {VISION_MISSION.vision.statement}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 pt-5 border-t border-current/10">
                {VISION_MISSION.vision.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      activeFocus === "vision"
                        ? "bg-white/10 text-amber-200"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#F59E0B]" />
                    {pillar}
                  </span>
                ))}
              </div>
            </div>

            {/* Mission Card */}
            <div
              onClick={() => setActiveFocus("mission")}
              onMouseEnter={() => setActiveFocus("mission")}
              className={`group cursor-pointer rounded-2xl p-7 sm:p-8 transition-all duration-300 ${
                activeFocus === "mission"
                  ? "bg-[#0F172A] text-white ring-2 ring-[#D97706] shadow-xl -translate-y-1"
                  : "bg-white text-[#0F172A] border border-slate-200 shadow-xs hover:border-[#D97706]/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    activeFocus === "mission"
                      ? "bg-[#D97706] text-white"
                      : "bg-amber-50 text-[#D97706] ring-1 ring-amber-200"
                  }`}
                >
                  <Target className="h-6 w-6" />
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    activeFocus === "mission"
                      ? "bg-white/10 text-[#F59E0B]"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {VISION_MISSION.mission.tagline}
                </span>
              </div>

              <h4 className="mt-6 text-2xl font-extrabold tracking-tight">
                {VISION_MISSION.mission.title}
              </h4>
              <p
                className={`mt-3 text-base leading-relaxed ${
                  activeFocus === "mission" ? "text-slate-200" : "text-slate-600"
                }`}
              >
                {VISION_MISSION.mission.statement}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5 pt-5 border-t border-current/10">
                {VISION_MISSION.mission.pillars.map((pillar) => (
                  <span
                    key={pillar}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      activeFocus === "mission"
                        ? "bg-white/10 text-amber-200"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#F59E0B]" />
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
