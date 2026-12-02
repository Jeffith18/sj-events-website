import React from "react";
import { MapPin, Globe, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/Navbar";
import { NAV_LINKS } from "@/data/sjEventsData";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <BrandLogo lightText />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              Established in 2017 in Chennai, SJ Events is a premier event
              management and large-scale manpower solutions partner serving
              corporate, academic, retail, and government organizations across
              South India.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-amber-300">
              <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
              HQ: Chennai, Tamil Nadu
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-[#F59E0B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 font-semibold text-[#F59E0B] transition-colors hover:text-amber-300"
                >
                  Request a Proposal
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Regional Service Areas */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Regional Service Areas
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              End-to-end event coordination and vetted manpower deployment
              across South India:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Chennai (HQ)", "Tamil Nadu", "Kerala", "Karnataka"].map(
                (region) => (
                  <span
                    key={region}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-200"
                  >
                    <Globe className="h-3 w-3 text-[#F59E0B]" />
                    {region}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 SJ Events. All rights reserved.</p>
          <p>
            Event Management &amp; Manpower Solutions • Chennai, Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
