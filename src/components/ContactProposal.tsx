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
  selectedService: string;
  onServiceChange: (service: string) => void;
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

  const serviceType = selectedService || SERVICES[0].title;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !phone.trim() || !eventDate) {
      setErrorMsg(
        "Please complete your name, email, phone number, and target event date."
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
    <section id="contact" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Pitch + Chennai HQ & Regional Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#B45309]">
                <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
                Request a Proposal
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Plan Your Next Event or{" "}
                <span className="text-[#D97706]">Manpower Deployment</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Share your requirements and our Chennai coordination desk will
                prepare a tailored operational plan, staffing blueprint, and
                transparent commercial quote.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F59E0B]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      Headquarters &amp; Service Regions
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      <strong className="text-[#0F172A]">HQ:</strong> Chennai,
                      Tamil Nadu
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Active coverage across Tamil Nadu, Kerala, and Karnataka.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#F59E0B]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      Rapid Proposal Turnaround
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Dedicated account supervisor assigned within 24 business
                      hours for urgent manpower or turnkey event briefs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-[#0F172A] p-6 text-white">
              <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
                Why Organizations Choose SJ Events
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  9+ years of verified South India field experience
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  Trained supervisors on every deployment site
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                  Single partner for both production &amp; staffing
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-9 shadow-sm">
              {submitted ? (
                <div className="py-6 text-center sm:text-left">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold text-[#0F172A]">
                    Proposal Request Received
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Thank you,{" "}
                    <span className="font-bold text-[#0F172A]">
                      {submitted.name}
                    </span>
                    . Your inquiry has been logged for our Chennai operations
                    team. Here is your request summary:
                  </p>

                  <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-left space-y-3 text-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Reference ID
                      </span>
                      <span className="font-mono font-bold text-[#D97706]">
                        {submitted.referenceId}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <span className="text-xs text-slate-500">
                          Service Type
                        </span>
                        <p className="font-semibold text-[#0F172A]">
                          {submitted.serviceType}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500">Location</span>
                        <p className="font-semibold text-[#0F172A]">
                          {submitted.location}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500">
                          Estimated Count
                        </span>
                        <p className="font-semibold text-[#0F172A]">
                          {submitted.headcount}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500">
                          Event Date
                        </span>
                        <p className="font-semibold text-[#0F172A]">
                          {submitted.eventDate}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#D97706] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="border-b border-slate-200 pb-4">
                    <h3 className="text-xl font-bold text-[#0F172A]">
                      Project &amp; Manpower Quote Form
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Fill in the details below for a customized proposal from SJ
                      Events.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
                    >
                      {errorMsg}
                    </div>
                  )}

                  {/* Name & Organization */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="proposal-name"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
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
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="proposal-org"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        Company / Institution
                      </label>
                      <input
                        id="proposal-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g., Capgemini / Aakash"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="proposal-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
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
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="proposal-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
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
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
                      />
                    </div>
                  </div>

                  {/* Service Type & Location */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="proposal-service"
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        <Briefcase className="h-3.5 w-3.5 text-[#D97706]" />
                        Service Type *
                      </label>
                      <select
                        id="proposal-service"
                        value={serviceType}
                        onChange={(e) => {
                          onServiceChange(e.target.value);
                        }}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-[#0F172A] focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="proposal-location"
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                        Location *
                      </label>
                      <select
                        id="proposal-location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-[#0F172A] focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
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
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        <Users className="h-3.5 w-3.5 text-[#D97706]" />
                        Estimated Manpower / Guest Count *
                      </label>
                      <input
                        id="proposal-headcount"
                        type="text"
                        value={headcount}
                        onChange={(e) => setHeadcount(e.target.value)}
                        placeholder="e.g., 150 staff or 500 guests"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
                      />
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {HEADCOUNT_PRESETS.map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setHeadcount(preset)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                              headcount === preset
                                ? "bg-[#0F172A] text-white"
                                : "bg-white text-slate-600 border border-slate-200 hover:border-[#D97706]"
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
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#D97706]" />
                        Event Date *
                      </label>
                      <input
                        id="proposal-date"
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
                      />
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label
                      htmlFor="proposal-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Project Scope / Brief (Optional)
                    </label>
                    <textarea
                      id="proposal-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your venue, shift requirements, event schedule, or specific roles needed..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#D97706] focus:outline-none focus:ring-2 focus:ring-[#D97706]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#D97706] px-6 py-4 text-base font-bold text-white shadow-md shadow-amber-900/10 transition-all duration-200 hover:bg-[#B45309] active:scale-[0.99] cursor-pointer"
                  >
                    Request a Customized Proposal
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
