"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/sjEventsData";

export function BrandLogo({ lightText = false }: { lightText?: boolean }) {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-3 focus:outline-none"
      aria-label="SJ Events Home"
    >
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] ring-1 ring-[#D97706]/50 shadow-sm transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="8"
            stroke="#D97706"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
          <path
            d="M16.5 14.2C16.5 12.8 15.3 12 13.5 12C11.7 12 10.5 12.9 10.5 14.3C10.5 15.8 11.9 16.4 13.8 16.9C15.9 17.5 17.2 18.4 17.2 20.6C17.2 22.8 15.5 24.2 13.2 24.2C11.1 24.2 9.6 23.1 9.3 21.4"
            stroke="#F8FAFC"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M27.5 12.2V20.4C27.5 22.7 26.1 24.2 23.8 24.2C22.1 24.2 20.9 23.3 20.4 21.9"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="27.5" cy="28" r="1.5" fill="#F59E0B" />
          <line
            x1="10"
            y1="28"
            x2="23"
            y2="28"
            stroke="#D97706"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span
          className={`text-lg font-extrabold tracking-tight leading-none ${
            lightText ? "text-white" : "text-[#0F172A]"
          }`}
        >
          SJ <span className="text-[#D97706]">Events</span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.2em] mt-1 ${
            lightText ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Chennai • Est. 2017
        </span>
      </div>
    </a>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = [
        "about",
        "vision-mission",
        "services",
        "achievements",
        "clients",
        "contact",
      ];
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            current = `#${id}`;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
          : "bg-[#F8FAFC]/95 backdrop-blur-sm border-b border-slate-200/60"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "text-[#D97706] bg-amber-50/80"
                    : "text-slate-700 hover:text-[#0F172A] hover:bg-slate-100/80"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Primary CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm ring-1 ring-[#0F172A] transition-all duration-200 hover:bg-[#D97706] hover:ring-[#D97706] hover:shadow-md active:scale-[0.98]"
          >
            Request a Proposal
            <ArrowUpRight className="h-4 w-4 text-[#F59E0B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-[#0F172A] shadow-xs transition-colors hover:bg-slate-100"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#D97706]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D97706] px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#B45309]"
              >
                Request a Proposal
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
