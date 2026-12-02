import React from "react";
import { MapPin, Globe, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/Navbar";
import { NAV_LINKS } from "@/data/sjEventsData";

export default function Footer() {
  return (
    <footer className="bg-twilight-network text-[#ECE9F6]/85 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Logo-only Brand Summary */}
          <div className="lg:col-span-5">
            <BrandLogo variant="dark" />
            <p className="mt-5 max-w-md text-sm md:text-[15px] leading-relaxed font-normal text-white/85">
              Established in 2017 in Chennai, delivering full-service event
              management and large-scale manpower solutions across Tamil Nadu,
              Kerala, and Karnataka.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#3B3166]/80 px-3.5 py-2 text-xs font-semibold text-[#56C5C5]">
              <MapPin className="h-3.5 w-3.5 text-[#56C5C5]" />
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
                    className="inline-flex items-center gap-1 text-[#ECE9F6]/75 transition-colors hover:text-[#56C5C5]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 font-bold text-[#56C5C5] transition-colors hover:text-[#56C5C5]"
                >
                  Request a Free Quote
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Regional Service Areas */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Regional Coverage
            </h3>
            <p className="mt-4 text-sm md:text-[15px] leading-relaxed font-normal text-white/85">
              End-to-end event coordination and vetted manpower deployment
              across major South Indian cities:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Chennai (HQ)", "Tamil Nadu", "Kerala", "Karnataka"].map(
                (region) => (
                  <span
                    key={region}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#3B3166]/80 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <Globe className="h-3 w-3 text-[#56C5C5]" />
                    {region}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#ECE9F6]/60 sm:flex-row">
          <p>© 2026 SJ Events. All rights reserved.</p>
          <p>
            Event Management &amp; Manpower Solutions • Chennai, Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
