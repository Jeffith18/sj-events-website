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
      className="scroll-mt-20 relative bg-twilight-network py-16 sm:py-24 text-white overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#56C5C5]/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#56C5C5]/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Highlight Banner Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] backdrop-blur-md px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#56C5C5]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#56C5C5]" />
              Key Achievements
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl leading-[1.08]">
              Proven Scale Across{" "}
              <span className="italic text-[#56C5C5] font-semibold">
                State &amp; National Operations
              </span>
            </h2>
            <p className="mt-3 text-base md:text-[17px] leading-relaxed font-normal text-white/85">
              Trusted for high-accountability public, academic, and sporting
              assignments requiring disciplined on-ground execution.
            </p>
          </div>

          <div className="inline-flex items-center gap-4 rounded-2xl border border-white/15 bg-[#3B3166]/70 px-5 py-3.5 backdrop-blur-md shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl self-start lg:self-auto">
            <div>
              <div className="tabular-nums text-2xl font-extrabold text-[#56C5C5]">
                100% SLA
              </div>
              <div className="text-xs font-medium text-white/80">
                Verified Field Coordination
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.iconName];
            const colSpanClass = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <div
                key={item.id}
                className={`group relative flex flex-col justify-between rounded-2xl border border-white/15 bg-[#3B3166]/70 p-6 sm:p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#56C5C5]/60 hover:bg-[#3B3166]/95 ${colSpanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-xl bg-white/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#ECE9F6]/90 ring-1 ring-white/10">
                      {item.tag}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#56C5C5] transition-colors group-hover:bg-[#56C5C5] group-hover:text-[#261E47]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-6 flex items-baseline gap-2.5">
                    <span className="tabular-nums text-3xl font-extrabold tracking-tight text-[#56C5C5] sm:text-4xl">
                      {item.metric}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/75">
                      {item.unit}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white">
                    {item.entity}
                  </h3>
                  <p className="mt-2 text-sm md:text-[15px] leading-relaxed font-normal text-white/85">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-1 w-14 rounded-full bg-gradient-to-r from-[#56C5C5] to-[#4BB5C1] transition-all duration-300 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
