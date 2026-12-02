"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  CheckCircle2,
  Briefcase,
  User,
  Mail,
  Phone,
  Award,
  RotateCcw,
} from "lucide-react";
import { SERVICES, TRUST_METRICS } from "@/data/sjEventsData";

interface HeroProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

export default function Hero({ selectedService, onServiceChange }: HeroProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quickError, setQuickError] = useState("");
  const [quickSent, setQuickSent] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError("");
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setQuickError(
        "Please enter your name, email address, and phone number."
      );
      return;
    }
    setQuickSent(true);
  };

  const resetQuickForm = () => {
    setQuickSent(false);
    setName("");
    setEmail("");
    setPhone("");
    setQuickError("");
  };

  return (
    <section
      id="top"
      className="relative bg-twilight-network text-white overflow-hidden"
    >
      {/* Faint decorative geometric network lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="netLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#56C5C5" />
            <stop offset="50%" stopColor="#928AC0" />
            <stop offset="100%" stopColor="#4BB5C1" />
          </linearGradient>
        </defs>
        <line x1="8%" y1="12%" x2="36%" y2="42%" stroke="url(#netLine)" strokeWidth="1" />
        <line x1="36%" y1="42%" x2="68%" y2="18%" stroke="url(#netLine)" strokeWidth="1" />
        <line x1="68%" y1="18%" x2="92%" y2="54%" stroke="url(#netLine)" strokeWidth="1" />
        <line x1="20%" y1="78%" x2="54%" y2="58%" stroke="url(#netLine)" strokeWidth="1" />
        <circle cx="8%" cy="12%" r="3" fill="#56C5C5" />
        <circle cx="36%" cy="42%" r="3.5" fill="#928AC0" />
        <circle cx="68%" cy="18%" r="3" fill="#4BB5C1" />
        <circle cx="92%" cy="54%" r="3.5" fill="#56C5C5" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#56C5C5]/40 bg-white/[0.08] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#56C5C5] backdrop-blur-xs">
              <MapPin className="h-3.5 w-3.5 text-[#56C5C5]" />
              Chennai HQ • Tamil Nadu • Kerala • Karnataka
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]">
              <span className="inline-block border-b-4 border-[#56C5C5] pb-1">
                Corporate Event Planner
              </span>{" "}
              &amp; Organisers in Chennai
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#ECE9F6]/85 sm:text-lg">
              Looking for reliable corporate event management in Chennai? As
              trusted corporate event organizers and experienced event planners
              in Chennai, we deliver end-to-end corporate events, conferences,
              annual meets, team events, product launches, and business
              gatherings.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#56C5C5] px-7 py-3.5 text-base font-bold text-[#261E47] shadow-lg shadow-[#56C5C5]/25 transition-all duration-200 hover:bg-[#4BB5C1] hover:text-white hover:-translate-y-0.5 active:translate-y-0"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/[0.08] px-7 py-3.5 text-base font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:border-[#56C5C5]/70 hover:bg-white/[0.14]"
              >
                Explore Services
                <ChevronDown className="h-4 w-4 text-[#56C5C5] transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </div>

            {/* Credibility Callouts */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#ECE9F6]/85">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#56C5C5]" />
                Established in 2017 • South India Coverage
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#56C5C5]" />
                Vetted &amp; Supervised On-Ground Teams
              </span>
            </div>
          </div>

          {/* Right Sidebar Proposal / Quote Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#3B3166]/90 p-6 sm:p-7 shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#56C5C5]">
                    Corporate Inquiry Desk
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-white">
                    Plan Your Event With Us
                  </h2>
                </div>
                <span className="rounded-full bg-[#56C5C5]/20 px-2.5 py-1 text-[11px] font-semibold text-[#56C5C5] ring-1 ring-[#56C5C5]/40">
                  24h Response
                </span>
              </div>

              {quickSent ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#56C5C5]/20 text-[#56C5C5]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    Quote Request Received
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#ECE9F6]/85">
                    Thank you, <strong className="text-white">{name}</strong>.
                    Our Chennai corporate events team will contact you at{" "}
                    <strong className="text-[#56C5C5]">{phone}</strong> and{" "}
                    <strong className="text-[#56C5C5]">{email}</strong> regarding{" "}
                    <strong>{selectedService}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={resetQuickForm}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleQuickSubmit}
                  className="mt-4 space-y-3.5"
                  noValidate
                >
                  {quickError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#56C5C5]/40 bg-[#56C5C5]/15 px-3 py-2 text-xs font-semibold text-cyan-100"
                    >
                      {quickError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="hero-name"
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-200 mb-1"
                    >
                      <User className="h-3 w-3 text-[#56C5C5]" />
                      Your Name *
                    </label>
                    <input
                      id="hero-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-white/15 bg-[#261E47]/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#56C5C5] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-email"
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-200 mb-1"
                    >
                      <Mail className="h-3 w-3 text-[#56C5C5]" />
                      Email Address *
                    </label>
                    <input
                      id="hero-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full rounded-xl border border-white/15 bg-[#261E47]/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#56C5C5] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-phone"
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-200 mb-1"
                    >
                      <Phone className="h-3 w-3 text-[#56C5C5]" />
                      Phone Number *
                    </label>
                    <input
                      id="hero-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number"
                      className="w-full rounded-xl border border-white/15 bg-[#261E47]/75 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-[#56C5C5] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-service"
                      className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-200 mb-1"
                    >
                      <Briefcase className="h-3 w-3 text-[#56C5C5]" />
                      Service Type
                    </label>
                    <select
                      id="hero-service"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#261E47]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#56C5C5] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option
                          key={service.id}
                          value={service.title}
                          className="bg-[#261E47] text-white"
                        >
                          {service.number} — {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="group mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient bg-brand-gradient-hover px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#2B3278]/30 ring-1 ring-[#56C5C5]/35 transition-all duration-200 cursor-pointer"
                  >
                    Get a Free Quote →
                  </button>
                </form>
              )}

              {/* Counter Below Button */}
              <div className="mt-4 flex items-center justify-center gap-2 border-t border-white/10 pt-3.5 text-xs font-semibold text-slate-200">
                <Award className="h-4 w-4 text-[#56C5C5]" />
                <span>1,000+ Successful Events Delivered</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust / Metrics Strip */}
      <div className="relative border-t border-white/10 bg-[#261E47]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {TRUST_METRICS.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-4 transition-all duration-200 hover:border-[#56C5C5]/60 hover:bg-[#3B3166]"
              >
                <div className="h-10 w-1.5 shrink-0 rounded-full bg-gradient-to-b from-[#56C5C5] to-[#4BB5C1]" />
                <div>
                  <div className="font-mono text-xl font-extrabold tracking-tight text-[#56C5C5] sm:text-2xl">
                    {item.value}
                  </div>
                  <div className="text-sm font-bold text-white">
                    {item.label}
                  </div>
                  <div className="text-xs text-[#ECE9F6]/75">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
