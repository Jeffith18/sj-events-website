"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { SERVICES } from "@/data/sjEventsData";
import {
  type InquirySubmissionResult,
  buildInquiryWhatsAppUrl,
  isValidEmail,
  isValidPhone,
  parseContactInput,
  submitInquiry,
} from "@/lib/submitInquiry";
import InquiryHandoffActions from "@/components/InquiryHandoffActions";

/**
 * HERO_SLIDES
 * Real SJ Events hospitality, venue operations, stage production, and brand activation photos
 * served from `public/hero/`.
 */
const HERO_SLIDES = [
  {
    id: "hospitality-suit-crew",
    imageUrl: "/hero/hero-1.jpg",
    alt: "SJ Events formal suit hospitality and event management crew indoors",
    label: "Formal Hospitality & Executive Event Crew",
  },
  {
    id: "sri-senthur-mahall-crew",
    imageUrl: "/hero/hero-2.jpg",
    alt: "SJ Events uniformed manpower team outside Sri Senthur Mahall",
    label: "On-Ground Venue & Wedding Operations",
  },
  {
    id: "v30-stage-production",
    imageUrl: "/hero/hero-3.png",
    alt: "V★30 floral and stage production setup managed by SJ Events",
    label: "Floral & Stage Production Setup",
  },
  {
    id: "fashion-activation-crew",
    imageUrl: "/hero/hero-4.png",
    alt: "SJ Events exhibition and fashion activation crew indoors",
    label: "Exhibition & Brand Activation Crew",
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] =
    useState<InquirySubmissionResult | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuickError("");

    const trimmedName = name.trim();
    const trimmedContact = contactInfo.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setQuickError("Please enter your full name.");
      return;
    }

    const parsedContact = parseContactInput(trimmedContact);
    const hasValidContact = parsedContact.email
      ? isValidEmail(parsedContact.email)
      : isValidPhone(trimmedContact);

    if (!trimmedContact || !hasValidContact) {
      setQuickError(
        "Please enter a valid work email or phone number (at least 7 digits)."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitInquiry({
        source: "hero-quote",
        name: trimmedName,
        email: parsedContact.email,
        phone: parsedContact.phone,
        serviceRequired: selectedService ?? "",
      });
      setSubmissionResult(result);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetQuickForm = () => {
    setSubmissionResult(null);
    setName("");
    setContactInfo("");
    setQuickError("");
  };

  const liveParsedContact = parseContactInput(contactInfo);
  const heroWhatsAppHref = buildInquiryWhatsAppUrl({
    name: name.trim(),
    email: liveParsedContact.email,
    phone: liveParsedContact.phone,
    serviceRequired: selectedService ?? "",
  });

  return (
    <section
      id="top"
      className="relative min-h-[88vh] flex flex-col justify-center bg-[#14102B] text-white overflow-hidden"
    >
      {/* Full-Bleed Background Photo Carousel */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === activeSlide
                ? "opacity-100 scale-105"
                : "opacity-0 scale-100"
            }`}
          >
            <Image
              src={slide.imageUrl}
              alt={slide.alt}
              fill
              unoptimized
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-[50%_25%] brightness-105 contrast-105"
            />
          </div>
        ))}
        {/* Light Directional Twilight Scrim: clear subject visibility center/right, readable left text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#18132E]/75 via-[#18132E]/35 to-[#18132E]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18132E]/35 via-transparent to-transparent" />
      </div>

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7 animate-fade-in-up">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-[4rem] lg:leading-[1.06]">
              Trusted{" "}
              <span className="italic font-semibold text-[#56C5C5]">
                Event Management &amp; Manpower
              </span>{" "}
              Partner in Chennai
            </h1>

            <p className="mt-6 max-w-2xl text-base md:text-[17px] leading-relaxed font-normal text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
              Established in 2017 in Chennai, delivering seamless corporate
              events, large-scale manpower deployment, and brand activations
              across Tamil Nadu, Kerala, and Karnataka.
            </p>

            {/* Two Side-by-Side CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl bg-[#56C5C5] px-7 py-3.5 text-base font-bold text-[#121024] shadow-lg shadow-[#56C5C5]/25 transition-all duration-300 hover:bg-[#45b3b3] hover:-translate-y-1 hover:shadow-xl active:translate-y-0"
              >
                Plan Your Event →
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 hover:border-white/50 hover:shadow-xl"
              >
                Explore Services
              </a>
            </div>
          </div>

          {/* Right Column: Floating White Rounded Quote Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/20 bg-white/95 backdrop-blur-md p-6 sm:p-8 text-[#1E293B] shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                    Get a Quote in{" "}
                    <span className="italic text-[#4BB5C1]">24 Hours</span>
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Fast proposal &amp; staffing plan from our Chennai desk.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#56C5C5]/30 bg-[#56C5C5]/15 px-2.5 py-1 text-[11px] font-bold text-[#2B3278]">
                  <Clock className="h-3 w-3 text-[#4BB5C1]" />
                  24h
                </span>
              </div>

              {submissionResult ? (
                <div className="py-5 text-center">
                  <div
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl ${
                      submissionResult.delivered
                        ? "bg-[#56C5C5]/20 text-[#2B3278]"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {submissionResult.delivered ? (
                      <CheckCircle2 className="h-7 w-7 text-[#4BB5C1]" />
                    ) : (
                      <AlertCircle className="h-7 w-7 text-amber-600" />
                    )}
                  </div>
                  <h3 className="font-display mt-3.5 text-2xl font-bold tracking-tight text-[#0F172A]">
                    {submissionResult.delivered
                      ? "Callback Request Sent!"
                      : "Email Delivery Needs Action"}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {submissionResult.delivered ? (
                      <>
                        Thank you,{" "}
                        <strong className="text-[#0F172A]">
                          {submissionResult.payload.name}
                        </strong>
                        . Your inquiry has been delivered to our Chennai desk (
                        <strong className="text-[#2B3278]">
                          Sjeventscrew@gmail.com
                        </strong>
                        ).
                      </>
                    ) : (
                      <>
                        Thank you,{" "}
                        <strong className="text-[#0F172A]">
                          {submissionResult.payload.name}
                        </strong>
                        . Use the buttons below to send your pre-filled brief
                        immediately.
                      </>
                    )}
                  </p>

                  {!submissionResult.delivered && submissionResult.errorMessage && (
                    <div
                      role="alert"
                      className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-left text-xs font-medium text-amber-900"
                    >
                      {submissionResult.errorMessage}
                    </div>
                  )}

                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left text-xs space-y-1.5">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                      <span className="font-bold uppercase tracking-wider text-slate-500">
                        Ref ID
                      </span>
                      <span className="tabular-nums font-bold text-[#2B3278]">
                        {submissionResult.payload.referenceId}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Contact: </span>
                      <span className="font-semibold text-[#0F172A]">
                        {submissionResult.payload.email ||
                          submissionResult.payload.phone}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Service: </span>
                      <span className="font-semibold text-[#0F172A]">
                        {submissionResult.payload.serviceRequired ||
                          "General Event / Manpower Inquiry"}
                      </span>
                    </div>
                  </div>

                  <InquiryHandoffActions
                    whatsappUrl={submissionResult.whatsappUrl}
                    mailtoUrl={submissionResult.mailtoUrl}
                    onReset={resetQuickForm}
                    resetLabel={
                      submissionResult.delivered
                        ? "Send Another Request"
                        : "Edit & Retry"
                    }
                    showEmailFallback={!submissionResult.delivered}
                    compact
                  />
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
                      disabled={isSubmitting}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#2B3278]/20 transition-all duration-200 hover:brightness-110 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        "Request Callback →"
                      )}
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
