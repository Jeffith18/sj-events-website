"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/sjEventsData";

export function BrandLogo({ variant = "light" }: { variant?: "light" | "dark" }) {
  if (variant === "dark") {
    return (
      <a
        href="#top"
        className="relative inline-flex items-center transition-transform duration-200 hover:scale-[1.02] focus:outline-none"
        aria-label="SJ Events Home"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(247,246,251,0.92)_0%,rgba(236,233,246,0.55)_45%,transparent_75%)] blur-xl"
        />
        <Image
          src="/sj-logo-transparent.png"
          alt="SJ Events"
          width={120}
          height={123}
          unoptimized
          priority
          className="relative h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]"
        />
      </a>
    );
  }

  return (
    <a
      href="#top"
      className="inline-flex items-center transition-transform duration-200 hover:scale-[1.02] focus:outline-none"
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
          ? "bg-[#F7F6FB]/95 backdrop-blur-md border-b border-[#928AC0]/25 shadow-sm"
          : "bg-[#F7F6FB]/90 backdrop-blur-md border-b border-[#928AC0]/20"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo variant="light" />

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-[#56C5C5]/20 text-[#2B3278]"
                    : "text-[#261E47]/80 hover:bg-[#ECE9F6] hover:text-[#2B3278]"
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
            className="group inline-flex items-center gap-2 rounded-xl bg-brand-gradient bg-brand-gradient-hover px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#2B3278]/20 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Request a Free Quote
            <ArrowUpRight className="h-4 w-4 text-[#56C5C5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#928AC0]/35 bg-white p-2.5 text-[#261E47] shadow-xs transition-colors hover:bg-[#ECE9F6]"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#928AC0]/25 bg-[#F7F6FB] px-4 pb-6 pt-3 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-[#261E47] transition-colors hover:bg-[#ECE9F6] hover:text-[#6A4C9C]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-base font-bold text-white shadow-sm"
              >
                Request a Free Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
