"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  MAP_SHARE_URL,
  SERVICES,
  WHATSAPP_URL,
} from "@/data/sjEventsData";
import {
  type InquirySubmissionResult,
  buildInquiryWhatsAppUrl,
  isValidEmail,
  isValidPhone,
  submitInquiry,
} from "@/lib/submitInquiry";
import InquiryHandoffActions from "@/components/InquiryHandoffActions";

export type ProposalSubmission = InquirySubmissionResult;

interface ContactProposalProps {
  selectedService: string | null;
  onServiceChange: (service: string | null) => void;
  submitted: ProposalSubmission | null;
  onSubmittedChange: (submission: ProposalSubmission | null) => void;
}

const HEAR_ABOUT_OPTIONS = [
  "Google Search",
  "Instagram / LinkedIn",
  "Client Referral",
  "Previous SJ Events Project",
  "Direct Outreach / Other",
];

export default function ContactProposal({
  selectedService,
  onServiceChange,
  submitted,
  onSubmittedChange,
}: ContactProposalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [locationVenue, setLocationVenue] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [budget, setBudget] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [referralSource, setReferralSource] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceType = selectedService ?? "";

  const consultationWhatsAppHref = buildInquiryWhatsAppUrl({
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    company: company.trim(),
    location: locationVenue.trim(),
    eventType: serviceType,
    teamSize: teamSize.trim(),
    budget: budget.trim(),
    preferredDate: eventDate,
    referralSource,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !company.trim() ||
      !locationVenue.trim() ||
      !serviceType
    ) {
      setErrorMsg(
        "Please fill in all required fields marked with * (Name, Official Email, Phone Number, Company Name, Location / Venue, and Type of Event)."
      );
      return;
    }

    if (!isValidEmail(email)) {
      setErrorMsg("Please enter a valid official email address.");
      return;
    }

    if (!isValidPhone(phone)) {
      setErrorMsg("Please enter a valid phone number (at least 7 digits).");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitInquiry({
        source: "contact-consultation",
        name,
        email,
        phone,
        company,
        location: locationVenue,
        eventType: serviceType,
        serviceRequired: serviceType,
        teamSize,
        budget,
        preferredDate: eventDate,
        referralSource,
      });
      onSubmittedChange(result);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    onSubmittedChange(null);
    setName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setLocationVenue("");
    setTeamSize("");
    setBudget("");
    setEventDate("");
    setReferralSource("");
    setErrorMsg("");
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-[#ECE9F6]">
      {/* 1. Dark Twilight-Purple Contact Hero Banner */}
      <div className="bg-gradient-to-br from-[#18132E] via-[#221A42] to-[#261E47] text-white pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Pill Badge */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#56C5C5]/40 bg-white/[0.08] px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#56C5C5]">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s Create Something{" "}
            <span className="text-[#56C5C5]">Extraordinary</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base md:text-[17px] leading-relaxed font-normal text-white/85">
            Tell us about your event vision and we&apos;ll craft a tailored
            proposal within 24 hours.
          </p>
        </div>
      </div>

      {/* 3 Info Cards overlapping banner transition */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: OFFICE ADDRESS */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-[#E5E2F3] flex flex-col justify-between transition-shadow hover:shadow-md">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5E2F3] text-[#2B3278]">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#6A4C9C]">
                  OFFICE ADDRESS
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-[#261E47]">
                SJ Events — Chennai HQ
              </h3>
              <p className="mt-1.5 text-sm md:text-[15px] leading-relaxed font-normal text-[#332B52]">
                Chennai, Tamil Nadu, India
                <br />
                Serving Tamil Nadu, Kerala &amp; Karnataka
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <a
                href={MAP_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2B3278] hover:text-[#4BB5C1] transition-colors"
              >
                View Office Location
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: CALL & EMAIL */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-[#E5E2F3] flex flex-col justify-between transition-shadow hover:shadow-md">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#56C5C5]/20 text-[#2B3278]">
                  <Phone className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#6A4C9C]">
                  CALL &amp; EMAIL
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-[#261E47]">
                Direct Coordination Desk
              </h3>
              <div className="mt-2 space-y-2 text-sm md:text-[15px] font-normal text-[#332B52]">
                <div>
                  <a
                    href={CONTACT_PHONE_TEL}
                    className="inline-flex items-center gap-2 font-semibold text-[#261E47] hover:text-[#4BB5C1] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#4BB5C1]" />
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 font-semibold text-[#261E47] hover:text-[#4BB5C1] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#4BB5C1]" />
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-[#6A4C9C]">
              Fast callback &amp; proposal support within 24 hours
            </div>
          </div>

          {/* Card 3: WORKING HOURS */}
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-[#E5E2F3] flex flex-col justify-between transition-shadow hover:shadow-md">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E5E2F3] text-[#2B3278]">
                  <Clock className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#6A4C9C]">
                  WORKING HOURS
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold tracking-tight text-[#261E47]">
                Consultation Availability
              </h3>
              <ul className="mt-2 space-y-1 text-sm md:text-[15px] leading-relaxed font-normal text-[#332B52]">
                <li className="font-semibold text-[#261E47]">
                  Monday – Saturday
                </li>
                <li className="tabular-nums">9:00 AM – 7:00 PM IST</li>
                <li className="text-[#6A4C9C] font-medium">
                  Sunday: By Appointment
                </li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-[#332B52]/80">
              On-ground event teams operate 24/7 on event days
            </div>
          </div>
        </div>

        {/* 2. Map Card + Free Event Budget Consultation Form */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: FIND US ON MAP + QUICK CONTACT */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Map Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#E5E2F3] overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#4BB5C1]" />
                  <span className="text-xs font-bold uppercase tracking-widest text-[#261E47]">
                    FIND US ON MAP
                  </span>
                </div>
                <span className="rounded-full bg-[#56C5C5]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#2B3278]">
                  Chennai, TN
                </span>
              </div>

              <div className="relative h-64 w-full bg-[#E5E2F3]">
                <iframe
                  title="SJ Events Chennai Location Map"
                  src="https://www.google.com/maps?q=Chennai,+Tamil+Nadu&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>

              <div className="p-5 flex items-center justify-between gap-4 bg-white">
                <p className="text-xs md:text-sm font-normal text-[#332B52]">
                  Visit our Chennai office or view exact directions.
                </p>
                <a
                  href={MAP_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:brightness-110 transition-all"
                >
                  Open in Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Dark QUICK CONTACT Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#18132E] via-[#221A42] to-[#261E47] p-6 sm:p-7 text-white shadow-lg">
              <span className="text-xs font-bold uppercase tracking-widest text-[#56C5C5]">
                QUICK CONTACT
              </span>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-white">
                Need Urgent Event Staffing?
              </h3>
              <p className="mt-2 text-sm md:text-[15px] leading-relaxed font-normal text-white/85">
                Reach our Chennai coordination desk directly by phone, email, or
                WhatsApp for immediate deployment support.
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={CONTACT_PHONE_TEL}
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3 text-sm font-semibold text-white hover:border-[#56C5C5]/60 hover:bg-white/[0.12] transition-all tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#56C5C5]" />
                  {CONTACT_PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3 text-sm font-semibold text-white hover:border-[#56C5C5]/60 hover:bg-white/[0.12] transition-all break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#56C5C5]" />
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#56C5C5] px-4 py-3 text-sm font-bold text-[#141026] hover:bg-[#4BB5C1] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Free Event Budget Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl shadow-sm border border-[#E5E2F3] overflow-hidden">
              {/* Top Brand-Gradient Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1]" />

              <div className="p-6 sm:p-8">
                {submitted ? (
                  <div className="py-6 text-center sm:text-left">
                    <div
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${
                        submitted.delivered
                          ? "bg-[#56C5C5]/20 text-[#2B3278]"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {submitted.delivered ? (
                        <CheckCircle2 className="h-8 w-8 text-[#4BB5C1]" />
                      ) : (
                        <AlertCircle className="h-8 w-8 text-amber-600" />
                      )}
                    </div>
                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#261E47]">
                      {submitted.delivered
                        ? "Callback Request Sent!"
                        : "Direct Email Delivery Needs Action"}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed font-normal text-[#332B52]">
                      Thank you,{" "}
                      <span className="font-bold text-[#261E47]">
                        {submitted.payload.name}
                      </span>
                      .{" "}
                      {submitted.delivered
                        ? `Your consultation inquiry has been delivered to our Chennai desk (${CONTACT_EMAIL}). You can also send a quick copy via WhatsApp below.`
                        : `Use Send via Email or Send via WhatsApp below to deliver your pre-filled brief straight to ${CONTACT_EMAIL} or ${CONTACT_PHONE_DISPLAY}.`}
                    </p>

                    {!submitted.delivered && submitted.errorMessage && (
                      <div
                        role="alert"
                        className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-left text-xs font-semibold text-amber-900"
                      >
                        {submitted.errorMessage}
                      </div>
                    )}

                    <div className="mt-6 rounded-2xl border border-[#E5E2F3] bg-[#F7F6FB] p-5 text-left space-y-3 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2F3] pb-2.5">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#6A4C9C]">
                          Reference ID
                        </span>
                        <span className="tabular-nums font-bold text-[#2B3278]">
                          {submitted.payload.referenceId}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <span className="text-xs text-[#6A4C9C]">
                            Type of Event
                          </span>
                          <p className="font-semibold text-[#261E47]">
                            {submitted.payload.eventType}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-[#6A4C9C]">
                            Company / Venue
                          </span>
                          <p className="font-semibold text-[#261E47]">
                            {submitted.payload.company} •{" "}
                            {submitted.payload.location}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-[#6A4C9C]">
                            Contact Details
                          </span>
                          <p className="font-semibold text-[#261E47] break-all">
                            {submitted.payload.email} • {submitted.payload.phone}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-[#6A4C9C]">
                            Team Size / Budget
                          </span>
                          <p className="font-semibold text-[#261E47]">
                            {submitted.payload.teamSize || "To be discussed"} •{" "}
                            {submitted.payload.budget || "To be discussed"}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-[#6A4C9C]">
                            Preferred Date
                          </span>
                          <p className="font-semibold text-[#261E47]">
                            {submitted.payload.preferredDate || "Flexible / TBD"}
                          </p>
                        </div>
                        <div>
                          <span className="text-xs text-[#6A4C9C]">
                            Referral Source
                          </span>
                          <p className="font-semibold text-[#261E47]">
                            {submitted.payload.referralSource || "Not specified"}
                          </p>
                        </div>
                      </div>
                    </div>

                    <InquiryHandoffActions
                      whatsappUrl={submitted.whatsappUrl}
                      mailtoUrl={submitted.mailtoUrl}
                      onReset={handleReset}
                      resetLabel={
                        submitted.delivered
                          ? "Submit Another Inquiry"
                          : "Edit & Retry"
                      }
                      showEmailFallback={!submitted.delivered}
                    />
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="border-b border-slate-100 pb-4">
                      <h3 className="text-2xl font-bold tracking-tight text-[#261E47]">
                        Free Event Budget Consultation
                      </h3>
                      <p className="mt-1 text-sm font-normal text-[#332B52]">
                        Share your requirements below to receive a customized
                        manpower &amp; production estimate.
                      </p>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#56C5C5]/50 bg-[#56C5C5]/15 px-4 py-3 text-xs font-semibold text-[#2B3278]"
                      >
                        {errorMsg}
                      </div>
                    )}

                    {/* Row 1: YOUR NAME *, OFFICIAL EMAIL *, PHONE NUMBER * */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="consult-name"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          YOUR NAME *
                        </label>
                        <input
                          id="consult-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3.5 py-2.5 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-email"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          OFFICIAL EMAIL *
                        </label>
                        <input
                          id="consult-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3.5 py-2.5 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-phone"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          PHONE NUMBER *
                        </label>
                        <div className="flex rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] focus-within:border-[#4BB5C1] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#56C5C5]/25 overflow-hidden">
                          <span className="inline-flex items-center px-3 text-xs font-bold text-[#2B3278] bg-[#E5E2F3]/70 border-r border-[#E5E2F3] select-none tabular-nums">
                            +91
                          </span>
                          <input
                            id="consult-phone"
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="72002 90682"
                            className="w-full bg-transparent px-3 py-2.5 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:outline-none tabular-nums"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 2: COMPANY NAME *, LOCATION / VENUE *, TYPE OF EVENT * */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="consult-company"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          COMPANY NAME *
                        </label>
                        <input
                          id="consult-company"
                          type="text"
                          required
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Organization / Brand"
                          className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3.5 py-2.5 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-location"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          LOCATION / VENUE *
                        </label>
                        <input
                          id="consult-location"
                          type="text"
                          required
                          value={locationVenue}
                          onChange={(e) => setLocationVenue(e.target.value)}
                          placeholder="Chennai / TN / KL / KA"
                          className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3.5 py-2.5 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-service"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          TYPE OF EVENT *
                        </label>
                        <select
                          id="consult-service"
                          required
                          value={serviceType}
                          onChange={(e) =>
                            onServiceChange(e.target.value || null)
                          }
                          className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3 py-2.5 text-sm font-semibold text-[#261E47] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                        >
                          <option value="">Select event type...</option>
                          {SERVICES.map((service) => (
                            <option key={service.id} value={service.title}>
                              {service.number} — {service.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 3: Optional details (TEAM SIZE, BUDGET, PREFERRED DATE) */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="consult-teamsize"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          TEAM SIZE
                        </label>
                        <input
                          id="consult-teamsize"
                          type="text"
                          value={teamSize}
                          onChange={(e) => setTeamSize(e.target.value)}
                          placeholder="e.g., 50 staff / 300 guests"
                          className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3.5 py-2.5 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-budget"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          BUDGET
                        </label>
                        <input
                          id="consult-budget"
                          type="text"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          placeholder="e.g., ₹2L – ₹10L"
                          className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3.5 py-2.5 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-date"
                          className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                        >
                          PREFERRED DATE
                        </label>
                        <input
                          id="consult-date"
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3.5 py-2.5 text-sm text-[#261E47] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                        />
                      </div>
                    </div>

                    {/* Row 4: HOW DID YOU HEAR ABOUT US? */}
                    <div>
                      <label
                        htmlFor="consult-referral"
                        className="block text-[11px] font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        HOW DID YOU HEAR ABOUT US?
                      </label>
                      <select
                        id="consult-referral"
                        value={referralSource}
                        onChange={(e) => setReferralSource(e.target.value)}
                        className="w-full rounded-xl border border-[#E5E2F3] bg-[#F7F6FB] px-3.5 py-2.5 text-sm text-[#261E47] focus:border-[#4BB5C1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      >
                        <option value="">Select an option (optional)</option>
                        {HEAR_ABOUT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Submit CTAs */}
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1] px-6 py-4 text-base font-semibold text-white shadow-md shadow-[#2B3278]/20 transition-all duration-200 hover:brightness-110 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          "Get Free Consultation →"
                        )}
                      </button>
                      <a
                        href={consultationWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-4 text-sm font-bold text-[#15803D] transition-all duration-200 hover:bg-[#25D366] hover:text-white"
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
        </div>
      </div>
    </section>
  );
}
