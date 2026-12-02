import React from "react";
import {
  ClipboardCheck,
  Award,
  FileScan,
  Landmark,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import { ACHIEVEMENTS, type AchievementItem } from "@/data/sjEventsData";

const ACHIEVEMENT_ICONS: Record<
  AchievementItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  ClipboardCheck,
  Award,
  FileScan,
  Landmark,
  BarChart3,
};

export default function AchievementsShowcase() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 relative bg-navy-grid py-16 sm:py-24 text-white overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D97706]/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D97706]/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Highlight Banner Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/40 bg-[#D97706]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Proven Operational Scale
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Key Achievements &amp;{" "}
              <span className="text-[#F59E0B]">Large-Scale Execution</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
              Trusted for mission-critical state, national, and marquee public
              operations where precision, compliance, and on-ground discipline
              are non-negotiable.
            </p>
          </div>

          <div className="inline-flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3.5 backdrop-blur-xs self-start lg:self-auto">
            <div className="text-right">
              <div className="font-mono text-2xl font-extrabold text-[#F59E0B]">
                100% SLA
              </div>
              <div className="text-xs font-medium text-slate-300">
                Audit-Ready Field Reporting
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid (5 bold stat cards: top 3 + bottom 2 wide balanced layout on lg) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.iconName];
            // First 3 cards span 2 cols each on 6-col grid; last 2 cards span 3 cols each for balanced visual hierarchy
            const colSpanClass =
              idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <div
                key={item.id}
                className={`group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/75 p-6 sm:p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D97706]/60 hover:bg-slate-900 ${colSpanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-lg bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300 ring-1 ring-white/10">
                      {item.tag}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D97706]/15 text-[#F59E0B] transition-colors group-hover:bg-[#D97706] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-6 flex items-baseline gap-2.5">
                    <span className="font-mono text-3xl font-extrabold tracking-tight text-[#F59E0B] sm:text-4xl">
                      {item.metric}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {item.unit}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    {item.entity}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-1 w-14 rounded-full bg-[#D97706]/60 transition-all duration-300 group-hover:w-full group-hover:bg-[#F59E0B]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
