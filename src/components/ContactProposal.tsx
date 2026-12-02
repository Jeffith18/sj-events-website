"use client";

import React, { useState } from "react";
import {
  Send,
  MapPin,
  Clock,
  CheckCircle2,
  Users,
  Calendar,
  Briefcase,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { SERVICES, SERVICE_LOCATIONS } from "@/data/sjEventsData";

export interface ProposalSubmission {
  name: string;
  organization: string;
  email: string;
  phone: string;
  serviceType: string;
  location: string;
  headcount: string;
  eventDate: string;
  notes: string;
  referenceId: string;
}

interface ContactProposalProps {
  selectedService: string | null;
  onServiceChange: (service: string | null) => void;
  submitted: ProposalSubmission | null;
  onSubmittedChange: (submission: ProposalSubmission | null) => void;
}

const HEADCOUNT_PRESETS = [
  "10 – 50",
  "50 – 150",
  "150 – 300",
  "300 – 1,000+",
];

export default function ContactProposal({
  selectedService,
  onServiceChange,
  submitted,
  onSubmittedChange,
}: ContactProposalProps) {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState<string>(SERVICE_LOCATIONS[0]);
  const [headcount, setHeadcount] = useState("50 – 150");
  const [eventDate, setEventDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const serviceType = selectedService ?? "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !serviceType ||
      !eventDate
    ) {
      setErrorMsg(
        "Please complete your name, email, phone number, service type, and target event date."
      );
      return;
    }

    const refId = `SJ-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    onSubmittedChange({
      name: name.trim(),
      organization: organization.trim() || "Individual / Corporate Inquiry",
      email: email.trim(),
      phone: phone.trim(),
      serviceType,
      location,
      headcount: headcount.trim() || "To be discussed",
      eventDate,
      notes: notes.trim(),
      referenceId: refId,
    });
  };

  const handleReset = () => {
    onSubmittedChange(null);
    setName("");
    setOrganization("");
    setEmail("");
    setPhone("");
    setEventDate("");
    setNotes("");
    setErrorMsg("");
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#ECE9F6] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2B3278] shadow-2xs ring-1 ring-[#928AC0]/25">
                <Sparkles className="h-3.5 w-3.5 text-[#56C5C5]" />
                Request a Free Quote
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#261E47] sm:text-4xl">
                Plan Your Next Event or{" "}
                <span className="text-brand-gradient">Manpower Deployment</span>
              </h2>
              <p className="mt-4 text-base md:text-[17px] leading-relaxed font-normal text-[#332B52]">
                Share your scope and our Chennai coordination team will send a
                tailored staffing blueprint, execution timeline, and transparent
                proposal.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-[#928AC0]/30 bg-white/90 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#261E47]">
                      Headquarters &amp; Service Coverage
                    </h3>
                    <p className="mt-1 text-sm text-[#261E47]/80">
                      <strong className="text-[#261E47]">HQ:</strong> Chennai,
                      Tamil Nadu
                    </p>
                    <p className="mt-0.5 text-xs text-[#6A4C9C] font-medium">
                      Active operations across Tamil Nadu, Kerala, and Karnataka.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#928AC0]/30 bg-white/90 p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#56C5C5]/20 text-[#2B3278]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#261E47]">
                      Fast Proposal Turnaround
                    </h3>
                    <p className="mt-1 text-sm text-[#261E47]/75">
                      Dedicated coordinator assigned within 24 hours for urgent
                      manpower mobilization or turnkey events.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-twilight-network p-6 text-white shadow-lg">
              <div className="text-xs font-bold uppercase tracking-widest text-[#56C5C5]">
                Why Organizations Partner With Us
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-[#ECE9F6]/90">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#56C5C5]" />
                  Nearly 9 years of South India field experience since 2017
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#56C5C5]" />
                  Dedicated on-ground supervisors for every deployment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#56C5C5]" />
                  Equal commitment from private functions to national exams
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Proposal Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#928AC0]/30 bg-[#F7F6FB] p-6 sm:p-9 shadow-sm">
              {submitted ? (
                <div className="py-6 text-center sm:text-left">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#56C5C5]/20 text-[#2B3278]">
                    <CheckCircle2 className="h-8 w-8 text-[#56C5C5]" />
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold text-[#261E47]">
                    Proposal Request Received
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#261E47]/75">
                    Thank you,{" "}
                    <span className="font-bold text-[#261E47]">
                      {submitted.name}
                    </span>
                    . Your inquiry has been logged for our Chennai operations
                    team. Summary:
                  </p>

                  <div className="mt-6 rounded-2xl border border-[#928AC0]/30 bg-white p-5 text-left space-y-3 text-sm">
                    <div className="flex items-center justify-between border-b border-[#928AC0]/20 pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#928AC0]">
                        Reference ID
                      </span>
                      <span className="tabular-nums font-bold text-[#2B3278]">
                        {submitted.referenceId}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <span className="text-xs text-[#928AC0]">
                          Service Type
                        </span>
                        <p className="font-semibold text-[#261E47]">
                          {submitted.serviceType}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-[#928AC0]">Location</span>
                        <p className="font-semibold text-[#261E47]">
                          {submitted.location}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-[#928AC0]">
                          Estimated Count
                        </span>
                        <p className="font-semibold text-[#261E47]">
                          {submitted.headcount}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-[#928AC0]">
                          Event Date
                        </span>
                        <p className="font-semibold text-[#261E47]">
                          {submitted.eventDate}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-95 cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="border-b border-[#928AC0]/25 pb-4">
                    <h3 className="text-xl font-bold text-[#261E47]">
                      Proposal &amp; Callback Inquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-[#6A4C9C]">
                      Select your service, target city or state, and event
                      schedule for a free quote.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#56C5C5]/40 bg-[#56C5C5]/15 px-4 py-3 text-xs font-semibold text-[#2B3278]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  {/* Name & Organization */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="proposal-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="proposal-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Arjun Ramanathan"
                        className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="proposal-org"
                        className="block text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        Company / Institution
                      </label>
                      <input
                        id="proposal-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g., Capgemini / Aakash"
                        className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="proposal-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="proposal-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="proposal-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="proposal-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      />
                    </div>
                  </div>

                  {/* Service Type & Location */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="proposal-service"
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        <Briefcase className="h-3.5 w-3.5 text-[#6A4C9C]" />
                        Service Type *
                      </label>
                      <select
                        id="proposal-service"
                        required
                        value={serviceType}
                        onChange={(e) => onServiceChange(e.target.value || null)}
                        className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm font-semibold text-[#261E47] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      >
                        <option value="">Select a service...</option>
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.number} — {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="proposal-location"
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        <MapPin className="h-3.5 w-3.5 text-[#6A4C9C]" />
                        Location *
                      </label>
                      <select
                        id="proposal-location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm font-semibold text-[#261E47] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      >
                        {SERVICE_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Estimated Manpower/Guest Count & Event Date */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="proposal-headcount"
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        <Users className="h-3.5 w-3.5 text-[#6A4C9C]" />
                        Estimated Manpower / Guest Count *
                      </label>
                      <input
                        id="proposal-headcount"
                        type="text"
                        value={headcount}
                        onChange={(e) => setHeadcount(e.target.value)}
                        placeholder="e.g., 150 staff or 500 guests"
                        className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm text-[#261E47] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      />
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {HEADCOUNT_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setHeadcount(preset)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors cursor-pointer ${
                              headcount === preset
                                ? "bg-[#56C5C5] text-[#261E47]"
                                : "bg-white text-[#261E47]/75 border border-[#928AC0]/30 hover:border-[#6A4C9C]"
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="proposal-date"
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#6A4C9C]" />
                        Event Date *
                      </label>
                      <input
                        id="proposal-date"
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm text-[#261E47] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                      />
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label
                      htmlFor="proposal-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-[#261E47] mb-1.5"
                    >
                      Project Scope / Brief (Optional)
                    </label>
                    <textarea
                      id="proposal-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share venue details, shift timings, or specific manpower roles required..."
                      className="w-full rounded-xl border border-[#928AC0]/35 bg-white px-4 py-3 text-sm text-[#261E47] placeholder:text-[#928AC0] focus:border-[#56C5C5] focus:outline-none focus:ring-2 focus:ring-[#56C5C5]/25"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-brand-gradient bg-brand-gradient-hover px-6 py-4 text-base font-bold text-white shadow-md shadow-[#2B3278]/20 transition-all duration-200 active:scale-[0.99] cursor-pointer"
                  >
                    Request a Free Quote
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
