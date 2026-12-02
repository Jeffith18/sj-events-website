import React from "react";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  ShieldCheck,
  Users,
  CalendarCheck2,
  CheckCircle2,
} from "lucide-react";
import { TRUST_METRICS } from "@/data/sjEventsData";

export default function Hero() {
  return (
    <section id="top" className="relative bg-navy-grid text-white overflow-hidden">
      {/* Decorative subtle top gold accent */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D97706]/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D97706]/40 bg-[#D97706]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
              <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
              Chennai HQ • Tamil Nadu • Kerala • Karnataka
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Seamless Events.{" "}
              <span className="text-[#F59E0B]">Reliable Manpower.</span>{" "}
              Exceptional Experiences.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Established in 2017 in Chennai, SJ Events delivers end-to-end event
              management and large-scale manpower solutions across Tamil Nadu,
              Kerala, and Karnataka.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#D97706] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-amber-900/25 transition-all duration-200 hover:bg-[#B45309] hover:-translate-y-0.5 active:translate-y-0"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600/80 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:border-[#F59E0B]/70 hover:bg-white/10"
              >
                Explore Services
                <ChevronDown className="h-4 w-4 text-[#F59E0B] transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Quick Credibility Indicators */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#F59E0B]" />
                Corporate, Govt & Academic Turnkey Partner
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#F59E0B]" />
                Vetted & Supervised On-Ground Teams
              </span>
            </div>
          </div>

          {/* Right Operational Readiness Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/10 bg-slate-900/80 p-6 sm:p-7 shadow-2xl backdrop-blur-md">
              <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-[#D97706]/30 via-transparent to-slate-700/20 blur-xs" />

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
                    Operational Command
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-white">
                    South India Deployment Hub
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
                  Active 2017–Present
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/5 bg-white/[0.03] p-3.5 transition-colors hover:border-[#D97706]/40">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D97706]/15 text-[#F59E0B]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      High-Compliance Public & Exam Ops
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      NEET, CBSE, TN Government SIR & India 360 election survey teams executed with strict SLA discipline.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/5 bg-white/[0.03] p-3.5 transition-colors hover:border-[#D97706]/40">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D97706]/15 text-[#F59E0B]">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      Trained Event Manpower Pool
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      Promoters, hostesses, registration desks, ushers, VIP hospitality & field supervisors across 3 states.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/5 bg-white/[0.03] p-3.5 transition-colors hover:border-[#D97706]/40">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D97706]/15 text-[#F59E0B]">
                    <CalendarCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      End-to-End Event Production
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      Corporate summits, retail activations, and private celebrations managed from concept to teardown.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
                <span>Trusted by 30+ marquee brands</span>
                <a
                  href="#clients"
                  className="font-semibold text-[#F59E0B] hover:text-amber-300 transition-colors"
                >
                  View Client Roster →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Strip (Key Metrics) */}
      <div className="relative border-t border-white/10 bg-[#0B1120]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {TRUST_METRICS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-all duration-200 hover:border-[#D97706]/50 hover:bg-white/[0.06]"
              >
                <div className="h-10 w-1 shrink-0 rounded-full bg-[#D97706]" />
                <div>
                  <div className="font-mono text-xl font-bold tracking-tight text-[#F59E0B] sm:text-2xl">
                    {item.value}
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {item.label}
                  </div>
                  <div className="text-xs text-slate-400">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
