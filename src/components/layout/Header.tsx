"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Menu, X, ArrowRight, PhoneCall } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Subtle Top Corporate Bar */}
      <div className="bg-[#0E1015] text-neutral-300 py-1.5 px-4 text-[11px] hidden lg:block border-b border-white/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C59A4E] opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C59A4E]" />
            </span>
            <span className="text-neutral-200 tracking-wide font-medium">
              Mobility-Based Digital Media Network · Hyderabad, India
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="hover:text-[#E2C58A] transition-colors"
            >
              {siteConfig.contact.email}
            </a>
            <span className="text-neutral-700">|</span>
            <a
              href={`tel:+${siteConfig.contact.whatsappRaw}`}
              className="hover:text-[#E2C58A] flex items-center gap-1.5 transition-colors font-medium"
            >
              <PhoneCall className="w-3 h-3 text-[#C59A4E]" />
              <span>{siteConfig.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Executive Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_6px_30px_-14px_rgba(17,19,24,0.18)] border-b border-neutral-200/80"
            : "bg-white border-b border-neutral-200/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[76px] gap-4">
            {/* Official Company Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0 group">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#FFFEFA] border border-[#C59A4E]/35 shadow-sm group-hover:border-[#C59A4E] transition-colors">
                <img
                  src="/admobitics-logo.jpg"
                  alt="Admobitics Digital Media Private Limited official logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-extrabold text-[17px] tracking-tight text-[#111318] flex items-center gap-1.5">
                  ADMOBITICS
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C59A4E]" />
                </span>
                <span className="text-[9.5px] tracking-[0.18em] text-[#9B742E] uppercase font-bold mt-1">
                  Digital Media Pvt Ltd
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-[#9B742E] bg-[#F7EFE1]"
                        : "text-[#3E434D] hover:text-[#111318] hover:bg-[#F3F2EE]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Compact Desktop Navigation (lg to xl) */}
            <nav aria-label="Main navigation" className="hidden lg:flex xl:hidden items-center gap-0.5">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                const shortLabel = item.label
                  .replace("About Us", "About")
                  .replace("Our Network", "Network")
                  .replace("Contact Us", "Contact");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-2.5 py-2 rounded-lg text-[12px] font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? "text-[#9B742E] bg-[#F7EFE1]"
                        : "text-[#3E434D] hover:text-[#111318] hover:bg-[#F3F2EE]"
                    }`}
                  >
                    {shortLabel}
                  </Link>
                );
              })}
            </nav>

            {/* Prominent Primary CTA */}
            <div className="hidden lg:flex items-center shrink-0">
              <Link
                href="/advertise"
                className="btn-gold px-5 py-2.5 rounded-xl text-[13px] whitespace-nowrap inline-flex items-center gap-2 touch-press"
              >
                <span>Advertise With Us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-xl bg-[#F3F2EE] text-[#111318] hover:bg-[#E8E5DE] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-neutral-200 px-4 pt-3 pb-6 space-y-1 shadow-xl">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#F7EFE1] text-[#9B742E]"
                      : "text-[#3E434D] hover:bg-[#F3F2EE] hover:text-[#111318]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4 mt-2 border-t border-neutral-100">
              <Link
                href="/advertise"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-gold w-full py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 touch-press"
              >
                <span>Advertise With Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
