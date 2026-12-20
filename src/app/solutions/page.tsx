import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CarFront,
  Bus,
  Car,
  Smartphone,
  Sliders,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Mobility Advertising Solutions",
  description:
    "Explore Admobitics' flagship auto-rickshaw digital advertising solution and our future roadmap across buses, cabs, mobile DOOH, and custom brand activations.",
  alternates: { canonical: "/solutions" },
};

const iconMap: Record<string, React.ElementType> = {
  "auto-digital": CarFront,
  "bus-advertising": Bus,
  "cab-advertising": Car,
  "mobile-digital": Smartphone,
  "custom-solutions": Sliders,
};

export default function SolutionsPage() {
  return (
    <div className="bg-[#FAFAF9]">
      {/* Dark Executive Header */}
      <section className="bg-[#0E1015] bg-grid-dark text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
            Our Solutions
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Outdoor Digital Advertising Built for Modern Mobility
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            Our flagship in-auto digital screen network is live today in Hyderabad, with future transit formats carefully planned on our product roadmap.
          </p>
        </div>
      </section>

      {/* Solutions Listing */}
      <section className="py-20 bg-white border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {siteConfig.solutions.map((sol) => {
            const Icon = iconMap[sol.id] || CarFront;
            const isFlagship = sol.id === "auto-digital";
            return (
              <div
                key={sol.id}
                className={`rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  isFlagship
                    ? "bg-[#0E1015] text-white border border-[#C59A4E]/50 shadow-xl"
                    : "card-corporate"
                }`}
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isFlagship
                          ? "bg-[#C59A4E]/20 text-[#E2C58A] border border-[#C59A4E]/40"
                          : sol.isActive
                            ? "bg-[#F7EFE1] text-[#9B742E] border border-[#C59A4E]/30"
                            : "bg-[#F3F2EE] text-[#686E78] border border-neutral-200"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                        isFlagship
                          ? "bg-[#C59A4E] text-[#0E1015]"
                          : sol.isActive
                            ? "bg-[#F7EFE1] text-[#9B742E] border border-[#C59A4E]/30"
                            : "bg-[#F3F2EE] text-[#686E78] border border-neutral-200"
                      }`}
                    >
                      {sol.status}
                    </span>
                  </div>

                  <h2
                    className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                      isFlagship ? "text-white" : "text-[#111318]"
                    }`}
                  >
                    {sol.title}
                  </h2>
                  <p
                    className={`text-sm sm:text-base leading-relaxed ${
                      isFlagship ? "text-neutral-300" : "text-[#3E434D]"
                    }`}
                  >
                    {sol.summary}
                  </p>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <ul className="space-y-2.5 text-sm">
                    {sol.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isFlagship || sol.isActive ? "text-[#C59A4E]" : "text-neutral-400"
                          }`}
                        />
                        <span className={isFlagship ? "text-neutral-200" : "text-[#3E434D]"}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={sol.isActive ? "/advertise" : "/partner"}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                        isFlagship
                          ? "btn-gold"
                          : sol.isActive
                            ? "btn-obsidian"
                            : "btn-outline-gold"
                      }`}
                    >
                      <span>
                        {sol.isActive ? "Advertise With Us" : "Register Roadmap Interest"}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
