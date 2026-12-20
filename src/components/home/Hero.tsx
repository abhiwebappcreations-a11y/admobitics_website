"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Handshake, Sparkles } from "lucide-react";
import { AutoRickshaw3D } from "@/components/home/AutoRickshaw3D";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAF9] bg-grid-light border-b border-neutral-200/80 pt-14 pb-20 lg:pt-20 lg:pb-28">
      {/* Subtle warm brand aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[680px] h-[480px] rounded-full bg-[#C59A4E]/10 blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Executive Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#C59A4E]/35 shadow-sm text-[11px] font-bold uppercase tracking-[0.14em] text-[#9B742E]">
              <Sparkles className="w-3.5 h-3.5 text-[#C59A4E]" />
              <span>Admobitics Digital Media · AdTech</span>
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-[-0.03em] text-[#111318] leading-[1.05]">
                Ads That Move.
                <br />
                <span className="text-[#C59A4E]">Brands That Grow.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#3E434D] leading-relaxed max-w-xl">
                Redefining outdoor advertising through innovative mobility-based digital media solutions. We connect brands with audiences through advertising experiences that move with the city.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/advertise"
                className="btn-gold px-7 py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2.5 touch-press"
              >
                <span>Advertise With Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/partner"
                className="btn-outline-gold px-7 py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2.5 touch-press"
              >
                <Handshake className="w-4 h-4 text-[#C59A4E]" />
                <span>Partner With Us</span>
              </Link>
            </div>

            {/* Trust Pillars (Zero public pricing, zero fabricated numbers) */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-200/80 max-w-lg">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#111318]">
                  Eye-Level
                </p>
                <p className="text-xs text-[#686E78] mt-1">
                  Passenger-facing HD displays
                </p>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#111318]">
                  Tech-Driven
                </p>
                <p className="text-xs text-[#686E78] mt-1">
                  Central playlist scheduling
                </p>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#111318]">
                  Measurable
                </p>
                <p className="text-xs text-[#686E78] mt-1">
                  Campaign reporting workflow
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D-Style Auto-Rickshaw Display */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <AutoRickshaw3D variant="hero" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
