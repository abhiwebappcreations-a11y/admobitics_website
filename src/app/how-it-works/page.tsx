import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MonitorPlay } from "lucide-react";
import { HowItWorksSteps } from "@/components/home/HowItWorksSteps";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Understand how Admobitics turns everyday auto-rickshaw journeys into measurable, eye-level digital advertising experiences in five simple steps.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <div className="bg-[#FAFAF9]">
      <section className="bg-[#0E1015] bg-grid-dark text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
            Operating Model
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Simple for Brands. Built for Real-World Mobility.
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            Every campaign moves smoothly from consultation to live passenger display and structured post-campaign reporting.
          </p>
        </div>
      </section>

      <HowItWorksSteps />

      <section className="py-20 bg-white border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
                <MonitorPlay className="w-4 h-4 text-[#C59A4E]" />
                <span>Creative Specifications</span>
              </div>
              <h2 className="text-3xl font-extrabold text-[#111318]">
                Optimized for In-Auto Viewing
              </h2>
              <p className="text-sm sm:text-base text-[#3E434D] leading-relaxed">
                Our screens are configured for clear silent visual storytelling so your message lands effortlessly during passenger commutes.
              </p>
              <div className="pt-2">
                <Link
                  href="/advertise"
                  className="btn-gold px-6 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 touch-press"
                >
                  <span>Start a Campaign Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="card-corporate rounded-2xl p-7 space-y-4">
                {[
                  { label: "Orientation", value: siteConfig.creativeSpecs.orientation },
                  { label: "Resolution", value: siteConfig.creativeSpecs.resolution },
                  { label: "Slot Duration", value: siteConfig.creativeSpecs.slotDuration },
                  { label: "Audio Policy", value: siteConfig.creativeSpecs.audioPolicy },
                  { label: "Supported Formats", value: siteConfig.creativeSpecs.supportedFormats },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3.5 border-b border-neutral-100 last:border-0 last:pb-0"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-[#686E78] inline-flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#C59A4E]" />
                      {row.label}
                    </span>
                    <span className="text-sm font-semibold text-[#111318]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
