"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/sjEventsData";

export function BrandLogo({ variant = "dark" }: { variant?: "light" | "dark" }) {
  if (variant === "dark") {
    return (
      <a
        href="#top"
        className="relative inline-flex items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,rgba(86,197,197,0.08)_50%,transparent_75%)] px-3 py-1 transition-transform duration-200 hover:scale-[1.03] focus:outline-none"
        aria-label="SJ Events Home"
      >
        <Image
          src="/sj-logo-transparent.png"
          alt="SJ Events"
          width={120}
          height={123}
          unoptimized
          priority
          className="h-12 md:h-14 w-auto object-contain brightness-125 contrast-125 drop-shadow-[0_0_2px_rgba(255,255,255,0.9)] drop-shadow-[0_2px_10px_rgba(86,197,197,0.55)]"
        />
      </a>
    );
  }

  return (
    <a
      href="#top"
      className="inline-flex items-center transition-transform duration-200 hover:scale-[1.03] focus:outline-none"
      aria-label="SJ Events Home"
    >
      <Image
        src="/sj-logo-transparent.png"
        alt="SJ Events"
        width={120}
        height={123}
        unoptimized
        priority
        className="h-12 md:h-14 w-auto object-contain"
      />
    </a>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#top");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = [
        "top",
        "about",
        "vision-mission",
        "services",
        "achievements",
        "clients",
        "contact",
      ];
      let current = "#top";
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
          ? "bg-[#121024]/95 backdrop-blur-md border-b border-white/10 shadow-lg"
          : "bg-[#121024]/90 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo Only */}
        <BrandLogo variant="dark" />

        {/* Center: Uppercase Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-1.5"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-xs font-bold tracking-wider uppercase transition-colors duration-200 ${
                  isActive
                    ? "text-[#56C5C5] bg-white/10"
                    : "text-white/90 hover:text-[#56C5C5] hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Gradient CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md shadow-[#2B3278]/30 ring-1 ring-white/20 transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0"
          >
            PLAN YOUR EVENT
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-white/15 bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#121024]/95 backdrop-blur-md px-4 pb-6 pt-3 shadow-xl">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-bold uppercase tracking-wider text-white/90 transition-colors hover:bg-white/10 hover:text-[#56C5C5]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#2B3278] via-[#6A4C9C] to-[#4BB5C1] px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-md"
              >
                PLAN YOUR EVENT
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
