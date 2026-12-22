import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { MapPin, Mail, Phone, ArrowUpRight, ShieldCheck } from "lucide-react";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#0E1015] text-neutral-400 border-t border-white/10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#FFFEFA] p-0.5 border border-[#C59A4E]/45">
                <img
                  src="/admobitics-logo.jpg"
                  alt="Admobitics Digital Media Private Limited official logo"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <div>
                <span className="font-extrabold text-lg tracking-tight text-white block leading-none">
                  ADMOBITICS
                </span>
                <span className="text-[10px] tracking-[0.16em] text-[#E2C58A] uppercase font-bold block mt-1">
                  Digital Media Private Limited
                </span>
              </div>
            </Link>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Redefining outdoor advertising through innovative mobility-based digital media solutions. Ads That Move. Brands That Grow.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[#C59A4E]/30 text-xs text-[#E2C58A]">
              <ShieldCheck className="w-4 h-4 text-[#C59A4E] shrink-0" />
              <span>Official Mobility Digital Media Network · India</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs font-bold text-white uppercase tracking-[0.14em]">
              Company
            </p>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#E2C58A] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-bold text-white uppercase tracking-[0.14em]">
              Solutions
            </p>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.solutions.map((sol) => (
                <li key={sol.id}>
                  <Link
                    href="/solutions"
                    className="hover:text-[#E2C58A] transition-colors inline-flex items-center gap-2"
                  >
                    <span>{sol.shortTitle}</span>
                    {!sol.isActive && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-neutral-500 border border-white/10">
                        Roadmap
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-bold text-white uppercase tracking-[0.14em]">
              Connect
            </p>
            <div className="space-y-3 text-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C59A4E] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.registeredAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C59A4E] shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C59A4E] shrink-0" />
                <a
                  href={`tel:+${siteConfig.contact.whatsappRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
              {siteConfig.contact.social.instagram && (
                <p className="flex items-center gap-2.5">
                  <svg
                    className="w-4 h-4 text-[#C59A4E] shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <a
                    href={siteConfig.contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @hinopt_official
                  </a>
                </p>
              )}
              <div className="pt-2">
                <Link
                  href="/advertise"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E2C58A] hover:underline"
                >
                  <span>Advertise With Us</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {siteConfig.legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-neutral-200 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
