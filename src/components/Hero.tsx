"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  RotateCcw,
  Clock,
  MessageCircle,
} from "lucide-react";
import { SERVICES, WHATSAPP_URL, buildWhatsAppUrl } from "@/data/sjEventsData";

/**
 * HERO_SLIDES
 * Swap any `imageUrl` below with local photos in `public/hero/` (e.g. "/hero/slide-1.jpg")
 * or high-resolution event photography URLs to customize the full-bleed hero background slider.
 */
const HERO_SLIDES = [
  {
    id: "conference-stage",
    imageUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1920&q=80",
    alt: "Large corporate conference and event stage with lighting and audience",
    label: "Corporate Conferences & Summits",
  },
  {
    id: "corporate-gala",
    imageUrl:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1920&q=80",
    alt: "Corporate team gala and banquet hall event gathering",
    label: "Corporate Galas & Annual Meets",
  },
  {
    id: "brand-activation",
    imageUrl:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1920&q=80",
    alt: "Exhibition, brand activation, and event management setup",
    label: "Brand Activations & Exhibitions",
  },
];

interface HeroProps {
  selectedService: string | null;
  onServiceChange: (service: string | null) => void;
}

export default function Hero({ selectedService, onServiceChange }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [quickError, setQuickError] = useState("");
  const [quickSent, setQuickSent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError("");
    if (!name.trim() || !contactInfo.trim()) {
      setQuickError("Please enter your name and email or phone number.");
      return;
    }
    setQuickSent(true);
  };

  const resetQuickForm = () => {
    setQuickSent(false);
    setName("");
    setContactInfo("");
    setQuickError("");
  };

  const heroWhatsAppHref =
    name.trim() || contactInfo.trim() || selectedService
      ? buildWhatsAppUrl(
          [
            "Hi SJ Events, I would like to inquire about an event:",
            name.trim() ? `Name: ${name.trim()}` : "",
            contactInfo.trim() ? `Contact: ${contactInfo.trim()}` : "",
            selectedService ? `Service: ${selectedService}` : "",
          ]
            .filter(Boolean)
            .join("\n")
        )
      : WHATSAPP_URL;

  return (
    <section
      id="top"
      className="relative min-h-[88vh] flex flex-col justify-center bg-[#14102B] text-white overflow-hidden"
    >
      {/* Full-Bleed Background Photo Carousel */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.imageUrl}
              alt={slide.alt}
              fill
              unoptimized
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
        {/* Dark Twilight-Purple / Charcoal Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#14102B]/90 via-[#1C1638]/75 to-[#14102B]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121024]/85 via-transparent to-[#121024]/30" />
      </div>

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7 animate-fade-in-up">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              Trusted{" "}
              <span className="text-[#56C5C5]">
                Event Management &amp; Manpower
              </span>{" "}
              Partner in Chennai
            </h1>

            <p className="mt-6 max-w-2xl text-base md:text-[17px] leading-relaxed font-normal text-white/85">
              Established in 2017 in Chennai, delivering seamless corporate
              events, large-scale manpower deployment, and brand activations
              across Tamil Nadu, Kerala, and Karnataka.
            </p>

            {/* Two Side-by-Side CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#56C5C5] px-7 py-3.5 text-base font-bold text-[#121024] shadow-lg shadow-[#56C5C5]/25 transition-all duration-200 hover:bg-[#45b3b3] hover:-translate-y-0.5 active:translate-y-0"
              >
                Plan Your Event →
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/5 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:border-white/60"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right Column: Floating White Rounded Quote Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white p-6 sm:p-8 text-[#1E293B] shadow-2xl ring-1 ring-white/20">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                    Get a Quote in 24 Hours
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Fast proposal &amp; staffing plan from our Chennai desk.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#56C5C5]/15 px-2.5 py-1 text-[11px] font-bold text-[#2B3278]">
                  <Clock className="h-3 w-3 text-[#4BB5C1]" />
                  24h
                </span>
              </div>

              {quickSent ? (
                <div className="py-7 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#56C5C5]/20 text-[#2B3278]">
                    <CheckCircle2 className="h-7 w-7 text-[#4BB5C1]" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                    Callback Request Confirmed
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    Thank you, <strong className="text-[#0F172A]">{name}</strong>.
                    Our Chennai team will reach out via{" "}
                    <strong className="text-[#2B3278]">{contactInfo}</strong>{" "}
                    regarding{" "}
                    <strong>{selectedService || "your upcoming event"}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={resetQuickForm}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-[#0F172A] hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleQuickSubmit}
                  className="mt-5 space-y-4"
                  noValidate
                >
                  {quickError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#4BB5C1]/40 bg-[#56C5C5]/15 px-3.5 py-2.5 text-xs font-semibold text-[#2B3278]"
                    >
                      {quickError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="hero-name"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="hero-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-contact"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Email / Phone Number *
                    </label>
                    <input
                      id="hero-contact"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Work email or +91 phone number"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-service"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="hero-service"
                      value={selectedService ?? ""}
                      onChange={(e) => onServiceChange(e.target.value || null)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F172A] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                    >
                      <option value="">Select a service (optional)</option>
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.number} — {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-1 space-y-2.5">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#2B3278]/20 transition-all duration-200 hover:brightness-110 cursor-pointer"
                    >
                      Request Callback →
                    </button>
                    <a
                      href={heroWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-2.5 text-xs font-bold text-[#15803D] transition-all duration-200 hover:bg-[#25D366] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp →
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Slide Indicator Pills */}
        <div
          className="mt-10 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Hero event slide selector"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isCurrent = index === activeSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Show slide ${index + 1}: ${slide.label}`}
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? "w-9 bg-[#56C5C5] shadow-sm shadow-[#56C5C5]/50"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
