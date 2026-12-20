import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Target, Eye, UserCheck, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, mission, vision, and founding leadership behind Admobitics Digital Media Private Limited.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAFAF9]">
      <section className="bg-[#0E1015] bg-grid-dark text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
            About Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Redefining Outdoor Advertising for a Moving World
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            Admobitics Digital Media Private Limited is building a modern, technology-driven mobility advertising network designed for lasting brand recall and measurable impact.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="card-corporate rounded-2xl p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#111318]">Our Story</h2>
            <p className="text-sm text-[#3E434D] leading-relaxed">
              Founded in Hyderabad, Admobitics was created with a clear observation: traditional outdoor billboards are passed in seconds, whereas passengers inside daily transit vehicles offer genuine, uninterrupted attention. We set out to build a refined digital media network that turns everyday mobility into a trusted communication channel for brands.
            </p>
          </article>

          <article className="card-corporate rounded-2xl p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#111318]">Our Mission</h2>
            <p className="text-sm text-[#3E434D] leading-relaxed">
              Making outdoor advertising more accessible, impactful, and measurable through innovative technology—enabling businesses of every scale to connect authentically with audiences across urban corridors.
            </p>
          </article>

          <article className="card-corporate rounded-2xl p-8 space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#111318]">Our Vision</h2>
            <p className="text-sm text-[#3E434D] leading-relaxed">
              Building a next-generation mobility-based advertising network that transforms how brands connect with people across India—uniting dependable hardware, disciplined operations, and intelligent digital media software.
            </p>
          </article>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-[#F3F2EE] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
              Leadership
            </span>
            <h2 className="text-3xl font-extrabold text-[#111318]">
              Founders & Directors
            </h2>
            <p className="text-sm text-[#3E434D]">
              Admobitics Digital Media Private Limited is led by a committed founding team based in Hyderabad, Telangana.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.founders.map((founder) => (
              <div key={founder.name} className="card-corporate rounded-2xl p-7 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#0E1015] text-[#E2C58A] flex items-center justify-center">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#111318]">{founder.name}</h3>
                  <p className="text-xs font-semibold text-[#9B742E] uppercase tracking-wider mt-0.5">
                    {founder.title}
                  </p>
                </div>
                <p className="text-xs text-[#686E78] pt-2 border-t border-neutral-100">
                  {founder.phone}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0E1015] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[#C59A4E]/35">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
                <ShieldCheck className="w-4 h-4 text-[#C59A4E]" />
                <span>Building With Integrity</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                Interested in Working or Partnering With Us?
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Reach out to our team directly to discuss brand campaigns, city expansion, or strategic partnerships.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/advertise"
                className="btn-gold px-6 py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2"
              >
                <span>Advertise With Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold border border-white/20 text-white hover:border-[#C59A4E] hover:text-[#E2C58A] inline-flex items-center justify-center transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
