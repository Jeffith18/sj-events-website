"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Calendar, ArrowRight, X, CheckCircle2, MapPin } from "lucide-react";

export interface PortfolioItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  location: string;
  serviceCategory: string;
  deliverables: string[];
}

/**
 * PORTFOLIO_ITEMS
 * Swap any `imageUrl` below with your own local event photos in `public/portfolio/`
 * (e.g. "/portfolio/event-1.jpg") or updated photo URLs at any time.
 */
const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "corporate-summit",
    tag: "Corporate",
    title: "Annual Corporate Summits & Conferences",
    subtitle:
      "Large-scale conferences, executive keynotes, and corporate gatherings delivered with precision.",
    imageUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
    location: "Chennai & Bengaluru",
    serviceCategory: "Corporate Event Solutions",
    deliverables: [
      "End-to-end conference stage & AV coordination",
      "Delegate check-in desks & VIP hospitality escorts",
      "Dedicated on-ground floor supervisors",
    ],
  },
  {
    id: "corporate-manpower",
    tag: "Corporate & Manpower",
    title: "Seminars & On-Ground Event Operations",
    subtitle:
      "Trained registration executives, ushers, supervisors, and seamless delegate management.",
    imageUrl:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
    location: "Tamil Nadu, Kerala & Karnataka",
    serviceCategory: "Event Manpower Solutions",
    deliverables: [
      "Vetted event promoters, hostesses & ushers",
      "Multi-desk registration & badge logistics",
      "Shift-managed supervisory teams",
    ],
  },
  {
    id: "brand-celebrations",
    tag: "Brand & Celebrations",
    title: "Brand Galas & Festive Stage Productions",
    subtitle:
      "Vibrant stage setups, product launches, and celebratory corporate & private experiences.",
    imageUrl:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
    location: "Chennai & Kochi",
    serviceCategory: "Brand Promotions & Activations",
    deliverables: [
      "Custom stage lighting, branding & show calling",
      "Product launch & customer engagement zones",
      "Hospitality & guest reception teams",
    ],
  },
  {
    id: "large-scale-outdoor",
    tag: "Large-Scale & Outdoor",
    title: "Marathons, Public Activations & Field Ops",
    subtitle:
      "High-volume volunteer deployment, outdoor crowd coordination, and multi-city activations.",
    imageUrl:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=80",
    location: "Chennai & Across South India",
    serviceCategory: "Event Production & Coordination",
    deliverables: [
      "150+ trained volunteers & zone marshals",
      "Vendor orchestration & outdoor logistics",
      "High-compliance public event crowd flow",
    ],
  },
];

interface PortfolioShowcaseProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export default function PortfolioShowcase({
  onSelectServiceForQuote,
}: PortfolioShowcaseProps) {
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(
    null
  );

  const handlePlanEvent = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 relative bg-newsprint-crinkle pb-16 sm:pb-24 border-b border-[#B8B9C0]/60"
    >
      {/* Centered Pill CTA bridging the divider between Client Marquee and Portfolio */}
      <div className="relative z-20 flex justify-center -translate-y-1/2">
        <button
          type="button"
          onClick={handlePlanEvent}
          className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#4BB5C1]/30 ring-4 ring-[#CFD0D4] transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <Calendar className="h-4 w-4 text-[#56C5C5]" />
          Plan Your Event
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-2 sm:px-6 lg:px-8">
        {/* Subtle Vertical Accent Line + OUR WORK Eyebrow + Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-4 h-8 w-0.5 rounded-full bg-gradient-to-b from-[#4BB5C1] via-[#6A4C9C] to-transparent"
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B8B9C0]/60 bg-[#F7F7F9]/95 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#2B3278]">
            OUR WORK
          </span>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-[#1A1533] sm:text-5xl leading-[1.08]">
            Our Event Management{" "}
            <span className="italic text-[#1F7F8B] font-semibold">
              Portfolio
            </span>
          </h2>
          <p className="mt-3 text-base md:text-[17px] leading-relaxed font-normal text-[#1A1533]/90">
            A glimpse into the corporate summits, brand activations, stage
            productions, and large-scale manpower operations we deliver across
            South India.
          </p>
        </div>

        {/* Clean 2x2 Portfolio Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
          {PORTFOLIO_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#B8B9C0]/60 bg-[#F7F7F9]/95 backdrop-blur-md shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#56C5C5]/70 hover:bg-[#F7F7F9] hover:shadow-xl"
            >
              {/* Event Photo */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#261E47]">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14102B]/35 via-transparent to-transparent" />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#56C5C5]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2B3278]">
                    {item.tag}
                  </span>
                  <h3 className="font-display mt-3.5 text-2xl font-bold tracking-tight text-[#1A1533] group-hover:text-[#2B3278] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-[15px] leading-relaxed font-normal text-[#1A1533]/85">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70">
                  <button
                    type="button"
                    onClick={() => setActiveProject(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2B3278] transition-colors hover:text-[#4BB5C1] cursor-pointer"
                  >
                    VIEW PROJECT →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightweight Project Quick-View Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121024]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#261E47]">
              <Image
                src={activeProject.imageUrl}
                alt={activeProject.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#121024]/75 text-white transition-colors hover:bg-[#121024] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-[#56C5C5]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2B3278]">
                  {activeProject.tag}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#4BB5C1]" />
                  {activeProject.location}
                </span>
              </div>

              <h3
                id="portfolio-modal-title"
                className="font-display mt-3 text-3xl font-bold tracking-tight text-[#261E47]"
              >
                {activeProject.title}
              </h3>
              <p className="mt-2 text-sm md:text-[15px] leading-relaxed font-normal text-[#332B52]">
                {activeProject.subtitle}
              </p>

              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                {activeProject.deliverables.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs font-semibold text-[#261E47]/85"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4BB5C1]" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const cat = activeProject.serviceCategory;
                    setActiveProject(null);
                    onSelectServiceForQuote(cat);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1] px-5 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110 cursor-pointer"
                >
                  Plan Similar Event
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
