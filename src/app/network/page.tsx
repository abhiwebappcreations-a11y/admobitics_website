import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Layers } from "lucide-react";
import { LiveNetworkStats } from "@/components/home/LiveNetworkStats";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Network & Live Statistics",
  description:
    "View Admobitics' verified live network statistics including active digital screens, cities covered, monthly passenger reach, and mobility partners across Hyderabad.",
  alternates: { canonical: "/network" },
};

export default function NetworkPage() {
  return (
    <div className="bg-[#FAFAF9]">
      {/* Header */}
      <section className="bg-[#0E1015] bg-grid-dark text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
            Our Network
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Verified Footprint. Built to Scale.
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            Our live statistics are managed directly through the Admobitics admin dashboard so partners and advertisers always see accurate, up-to-date figures.
          </p>
        </div>
      </section>

      {/* Live Stats */}
      <section className="py-20 bg-[#F3F2EE] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318]">
              Live Network Statistics
            </h2>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#9B742E] bg-[#F7EFE1] border border-[#C59A4E]/30 px-3.5 py-1.5 rounded-full">
              <ShieldCheck className="w-4 h-4 text-[#C59A4E]" />
              <span>Admin-Managed · Zero Fabricated Figures</span>
            </span>
          </div>

          <LiveNetworkStats dark={false} />
        </div>
      </section>

      {/* Priority Corridors */}
      <section className="py-20 bg-white border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
              Target Corridors
            </span>
            <h2 className="text-3xl font-extrabold text-[#111318]">
              Key Urban Zones in Hyderabad
            </h2>
            <p className="text-sm sm:text-base text-[#3E434D] leading-relaxed">
              We focus on high-density commercial, technology, retail, and residential transit corridors to maximize everyday passenger attention.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {siteConfig.targetZones.map((zone) => (
              <div
                key={zone}
                className="card-corporate rounded-2xl p-6 flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0E1015] text-[#E2C58A] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#111318]">{zone}</h3>
                  <p className="text-xs text-[#686E78] mt-0.5">
                    Hyderabad · Telangana
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Display Spec Summary */}
      <section className="py-20 bg-[#FAFAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0E1015] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[#C59A4E]/35">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
                <Layers className="w-4 h-4 text-[#C59A4E]" />
                <span>Hardware Standard</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Full HD 16:9 Passenger-Facing Displays
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Standardized display specifications ensure every creative appears sharp, legible, and consistently framed across our network.
              </p>
            </div>
            <Link
              href="/advertise"
              className="btn-gold px-7 py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 shrink-0 touch-press"
            >
              <span>Request Campaign Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
