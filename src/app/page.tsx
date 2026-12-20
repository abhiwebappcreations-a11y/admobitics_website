import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Eye,
  Target,
  CarFront,
  Bus,
  Car,
  Smartphone,
  Sliders,
  CheckCircle2,
  Cpu,
  Globe2,
  TrendingUp,
  Handshake,
  Quote,
} from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { HowItWorksSteps } from "@/components/home/HowItWorksSteps";
import { LiveNetworkStats } from "@/components/home/LiveNetworkStats";
import { AutoRickshaw3D } from "@/components/home/AutoRickshaw3D";
import { siteConfig } from "@/config/site";

const solutionIcons: Record<string, React.ElementType> = {
  "auto-digital": CarFront,
  "bus-advertising": Bus,
  "cab-advertising": Car,
  "mobile-digital": Smartphone,
  "custom-solutions": Sliders,
};

export default function HomePage() {
  const hasGenuineTestimonials = siteConfig.testimonials.length > 0;

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF9]">
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. ABOUT US — Story, Mission, Vision */}
      <section id="about" className="py-24 bg-white border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
                About Admobitics
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#111318] leading-tight">
                Transforming Urban Mobility Into a Smarter Media Network
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#9B742E] hover:text-[#111318] transition-colors shrink-0"
            >
              <span>Explore Our Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="card-corporate rounded-2xl p-8 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#F7EFE1] border border-[#C59A4E]/30 text-[#9B742E] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#111318]">Our Story</h3>
              <p className="text-sm text-[#3E434D] leading-relaxed">
                Admobitics Digital Media Private Limited was established in Hyderabad to modernize everyday outdoor advertising. Recognizing that urban commuters spend meaningful time inside daily transit vehicles, we built a dedicated digital media network designed around real passenger attention.
              </p>
            </article>

            <article className="card-corporate rounded-2xl p-8 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#F7EFE1] border border-[#C59A4E]/30 text-[#9B742E] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#111318]">Our Mission</h3>
              <p className="text-sm text-[#3E434D] leading-relaxed">
                Making outdoor advertising more accessible, impactful, and measurable through innovative technology—empowering emerging and established brands alike to engage city audiences with precision.
              </p>
            </article>

            <article className="card-corporate rounded-2xl p-8 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#F7EFE1] border border-[#C59A4E]/30 text-[#9B742E] flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-[#111318]">Our Vision</h3>
              <p className="text-sm text-[#3E434D] leading-relaxed">
                Building a next-generation mobility-based advertising network that transforms how brands connect with people across cities—combining clean hardware, smart software, and scalable partnerships.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. OUR SOLUTIONS — Flagship & Future Roadmap */}
      <section id="solutions" className="py-24 bg-[#FAFAF9] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
                Our Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#111318] leading-tight">
                A Connected Ecosystem for Mobility Advertising
              </h2>
              <p className="text-base text-[#3E434D] leading-relaxed">
                Built around our flagship in-auto digital screen network, with a disciplined roadmap across future urban transit categories.
              </p>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#9B742E] hover:text-[#111318] transition-colors shrink-0"
            >
              <span>View All Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.solutions.map((solution) => {
              const Icon = solutionIcons[solution.id] || CarFront;
              const isFlagship = solution.id === "auto-digital";
              return (
                <article
                  key={solution.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${
                    isFlagship
                      ? "bg-[#0E1015] text-white border border-[#C59A4E]/55 shadow-[0_24px_60px_-24px_rgba(14,16,21,0.55)] md:col-span-2 lg:col-span-2"
                      : "card-corporate"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          isFlagship
                            ? "bg-[#C59A4E]/20 text-[#E2C58A] border border-[#C59A4E]/40"
                            : solution.isActive
                              ? "bg-[#F7EFE1] text-[#9B742E] border border-[#C59A4E]/30"
                              : "bg-[#F3F2EE] text-[#686E78] border border-neutral-200"
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase ${
                          isFlagship
                            ? "bg-[#C59A4E] text-[#0E1015]"
                            : solution.isActive
                              ? "bg-[#F7EFE1] text-[#9B742E] border border-[#C59A4E]/30"
                              : "bg-[#F3F2EE] text-[#686E78] border border-neutral-200"
                        }`}
                      >
                        {solution.status}
                      </span>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-bold mb-3 ${
                        isFlagship ? "text-white" : "text-[#111318]"
                      }`}
                    >
                      {solution.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        isFlagship ? "text-neutral-300 max-w-xl" : "text-[#3E434D]"
                      }`}
                    >
                      {solution.summary}
                    </p>

                    <ul
                      className={`grid gap-2.5 text-xs sm:text-[13px] ${
                        isFlagship ? "sm:grid-cols-2" : "grid-cols-1"
                      }`}
                    >
                      {solution.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFlagship || solution.isActive
                                ? "text-[#C59A4E]"
                                : "text-neutral-400"
                            }`}
                          />
                          <span className={isFlagship ? "text-neutral-200" : "text-[#3E434D]"}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-7 mt-7 border-t border-current/10 flex items-center justify-between">
                    <Link
                      href={solution.isActive ? "/advertise" : "/partner"}
                      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                        isFlagship
                          ? "text-[#E2C58A] hover:text-white"
                          : solution.isActive
                            ? "text-[#9B742E] hover:text-[#111318]"
                            : "text-[#686E78] hover:text-[#111318]"
                      }`}
                    >
                      <span>
                        {solution.isActive ? "Enquire Now" : "Explore Roadmap Partnership"}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (5 Steps) */}
      <HowItWorksSteps />

      {/* 5. OUR NETWORK — LIVE STATISTICS (Editable via Admin Dashboard) */}
      <section className="py-24 bg-[#0E1015] bg-grid-dark text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
                Our Network
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
                Verified Live Network Footprint
              </h2>
              <p className="text-base text-neutral-400 leading-relaxed">
                Real, transparent network metrics updated directly through our internal management dashboard as Admobitics scales across corridors and cities.
              </p>
            </div>
            <Link
              href="/network"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#E2C58A] hover:text-white transition-colors shrink-0"
            >
              <span>View Network Details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <LiveNetworkStats dark />
        </div>
      </section>

      {/* 6. 3D VISUAL EXPERIENCE SPOTLIGHT */}
      <section className="py-24 bg-white border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
                Product Experience
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318] leading-tight">
                Engineered for Real Commutes, Not Roadside Clutter
              </h2>
              <p className="text-sm sm:text-base text-[#3E434D] leading-relaxed">
                Toggle between our live in-auto display footage and our interactive 3D concept view to see how Admobitics integrates seamlessly inside commercial auto-rickshaws—positioning your brand directly in front of passengers.
              </p>
              <div className="space-y-3 pt-2">
                {[
                  "Clean, glare-conscious passenger-facing hardware",
                  "Vibration-damped mounting tailored for daily city routes",
                  "Remote playlist scheduling built for operational scale",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-sm text-[#111318]">
                    <CheckCircle2 className="w-4 h-4 text-[#C59A4E] shrink-0 mt-1" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/advertise"
                  className="btn-obsidian px-6 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 touch-press"
                >
                  <span>Request a Campaign Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AutoRickshaw3D variant="showcase" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. INVESTOR & BUSINESS CREDIBILITY SECTION */}
      <section className="py-24 bg-[#F3F2EE] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
              Strategic Direction
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#111318] leading-tight">
              Building the Future of Mobility Advertising.
            </h2>
            <p className="text-base text-[#3E434D] leading-relaxed">
              Admobitics is structured as a technology-driven outdoor media company focused on durable unit operations, disciplined expansion, and long-term ecosystem partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: TrendingUp,
                title: "Scalable Business Model",
                desc: "Designed to expand smoothly from city pilot corridors into multi-city transit media inventory.",
              },
              {
                icon: Cpu,
                title: "Technology-Driven Approach",
                desc: "Centralized scheduling, structured enquiry management, and digital reporting workflows.",
              },
              {
                icon: Globe2,
                title: "Growing Media Network",
                desc: "Anchored in India’s high-frequency urban mobility ecosystem beginning in Hyderabad.",
              },
              {
                icon: Handshake,
                title: "Strategic Partnerships",
                desc: "Open to brand partners, fleet collaborators, franchise operators, and institutional alliances.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-corporate rounded-2xl p-6 space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#0E1015] text-[#E2C58A] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#111318]">{item.title}</h3>
                  <p className="text-xs sm:text-[13px] text-[#686E78] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS — Hidden automatically until genuine feedback exists */}
      {hasGenuineTestimonials && (
        <section className="py-24 bg-white border-b border-neutral-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
                Client & Partner Voices
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111318]">
                Trusted by Businesses Moving Forward
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {siteConfig.testimonials.map((item) => (
                <blockquote
                  key={item.id}
                  className="card-corporate rounded-2xl p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <Quote className="w-6 h-6 text-[#C59A4E]" />
                    <p className="text-sm text-[#3E434D] leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <footer className="border-t border-neutral-100 pt-4">
                    <p className="text-sm font-bold text-[#111318]">{item.author}</p>
                    <p className="text-xs text-[#686E78]">
                      {item.role} · {item.company}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. EXECUTIVE CALL TO ACTION */}
      <section className="py-24 bg-[#0E1015] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#E2C58A]">
            Start a Conversation
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Ready to Move Your Brand Forward?
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Connect with our team to discuss tailored mobility advertising campaigns or strategic partnership opportunities.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/advertise"
              className="btn-gold w-full sm:w-auto px-8 py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 touch-press"
            >
              <span>Advertise With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/partner"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-semibold border border-white/20 text-white hover:border-[#C59A4E] hover:text-[#E2C58A] transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Partner With Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
