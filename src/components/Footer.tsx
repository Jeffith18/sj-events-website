import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";
import { BrandLogo } from "@/components/Navbar";
import { SERVICES } from "@/data/sjEventsData";

const MAP_SHARE_URL = "https://share.google/ZNSL7SCLgzFWLMe13";
const WHATSAPP_URL =
  "https://wa.me/917200290682?text=Hello%20SJ%20Events%2C%20I%20would%20like%20to%20enquire%20about%20event%20management%20and%20manpower%20solutions.";

const FOOTER_QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Our Portfolio", href: "#portfolio" },
  { label: "Achievements", href: "#achievements" },
  { label: "Clients", href: "#clients" },
  { label: "Contact Us", href: "#contact" },
  { label: "Get a Quote", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#141026] to-[#261E47] text-white/85 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="mt-5 max-w-sm text-sm md:text-[15px] leading-relaxed font-normal text-white/85">
              Established in 2017 in Chennai, SJ Events delivers full-service
              corporate event management, brand activations, and large-scale
              manpower solutions across Chennai, Tamil Nadu, Kerala, and
              Karnataka.
            </p>

            {/* Social & Direct Action Links */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SJ Events WhatsApp"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#56C5C5] hover:text-[#56C5C5] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp
              </a>
              <a
                href="mailto:Sjeventscrew@gmail.com"
                aria-label="Email SJ Events"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#56C5C5] hover:text-[#56C5C5] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#56C5C5]" />
                Email
              </a>
              <a
                href={MAP_SHARE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SJ Events Location on Google Maps"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-white hover:border-[#56C5C5] hover:text-[#56C5C5] transition-colors"
              >
                <MapPin className="h-4 w-4 text-[#56C5C5]" />
                Location
              </a>
            </div>
          </div>

          {/* Column 2: QUICK LINKS */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              QUICK LINKS
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`inline-flex items-center gap-1 transition-colors ${
                      link.label === "Get a Quote"
                        ? "font-bold text-[#56C5C5] hover:text-white"
                        : "text-white/80 hover:text-[#56C5C5]"
                    }`}
                  >
                    {link.label}
                    {link.label === "Get a Quote" && (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: OUR SERVICES (01-06) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              OUR SERVICES
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="inline-flex items-baseline gap-2 text-white/80 hover:text-[#56C5C5] transition-colors"
                  >
                    <span className="text-xs font-bold text-[#56C5C5] tabular-nums">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: GET IN TOUCH */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              GET IN TOUCH
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={MAP_SHARE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2.5 text-white/85 hover:text-[#56C5C5] transition-colors"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#56C5C5]" />
                  <span>
                    Chennai, Tamil Nadu (HQ)
                    <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#56C5C5] ml-1.5">
                      Maps <ExternalLink className="h-3 w-3" />
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+917200290682"
                  className="flex items-center gap-2.5 text-white/85 hover:text-[#56C5C5] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#56C5C5]" />
                  <span>+91 72002 90682</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:Sjeventscrew@gmail.com"
                  className="flex items-center gap-2.5 text-white/85 hover:text-[#56C5C5] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#56C5C5]" />
                  <span>Sjeventscrew@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/65 sm:flex-row">
          <p>© 2026 SJ Events. All rights reserved.</p>
          <p>
            Event Management &amp; Manpower Solutions • Chennai, Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
