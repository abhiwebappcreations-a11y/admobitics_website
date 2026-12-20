"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Send,
  MessageCircle,
  Eye,
  Target,
  BarChart3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const industries = [
  "Real Estate & Infrastructure",
  "Food, Restaurants & Hospitality",
  "Education & EdTech",
  "Healthcare & Clinics",
  "Retail, Fashion & Lifestyle",
  "Automotive & EVs",
  "Banking, FinTech & Insurance",
  "Technology & Startups",
  "Events & Entertainment",
  "Other",
];

export default function AdvertisePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    industry: "Real Estate & Infrastructure",
    city: "Hyderabad",
    requirements: "",
    additionalMessage: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "advertiser", data: formData }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const err = await res.json().catch(() => ({}));
        setErrorMessage(
          err.details ||
            err.error ||
            "Your enquiry could not be submitted right now. Please connect with our sales team on WhatsApp."
        );
      }
    } catch {
      setErrorMessage(
        "Unable to reach the server. Please use the WhatsApp button to connect with our sales team immediately."
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappSummary = `Hello Admobitics team, I just submitted an advertising enquiry.\nName: ${formData.fullName}\nCompany: ${formData.companyName}\nCity: ${formData.city}\nIndustry: ${formData.industry}\nRequirements: ${formData.requirements}`;

  return (
    <div className="bg-[#FAFAF9]">
      {/* Executive Header */}
      <section className="bg-[#0E1015] bg-grid-dark text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
            Advertise With Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Put Your Brand Directly in Front of Moving Audiences
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            Share your campaign goals with Admobitics. Our sales team crafts custom mobility advertising proposals tailored to your brand and personally connects with you on WhatsApp.
          </p>
        </div>
      </section>

      {/* Benefits + Enquiry Form */}
      <section className="py-20 bg-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Benefits */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
                Why Admobitics
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318]">
                Built for Meaningful Brand Attention
              </h2>
              <p className="text-sm text-[#3E434D] leading-relaxed">
                Commercial plans and campaign structures are tailored confidentially based on your industry, city corridors, and duration requirements.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: Eye,
                  title: "Uninterrupted Eye-Level Exposure",
                  desc: "Reach passengers inside auto-rickshaws during daily rides without roadside distraction.",
                },
                {
                  icon: Target,
                  title: "Corridor-Focused Targeting",
                  desc: "Align campaigns with high-frequency commercial, retail, and residential zones.",
                },
                {
                  icon: BarChart3,
                  title: "Structured Reporting",
                  desc: "Receive clear campaign summaries and operational feedback throughout your run.",
                },
                {
                  icon: ShieldCheck,
                  title: "Dedicated Sales Consultation",
                  desc: "Our team reviews every brief personally and shares tailored options via WhatsApp or email.",
                },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.title}
                    className="bg-white rounded-2xl p-5 border border-neutral-200 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0E1015] text-[#E2C58A] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#111318]">{b.title}</h3>
                      <p className="text-xs text-[#686E78] mt-1 leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm p-7 sm:p-10">
              {submitted ? (
                <div className="text-center py-12 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#F7EFE1] border border-[#C59A4E]/45 text-[#9B742E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318]">
                    Enquiry Submitted Successfully
                  </h2>
                  <p className="text-sm text-[#3E434D] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. Your advertising enquiry for{" "}
                    <strong>{formData.companyName}</strong> has been logged in our system. Our sales team will personally reach out to you via WhatsApp shortly.
                  </p>
                  <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
                        whatsappSummary
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold px-7 py-3.5 rounded-xl text-sm inline-flex items-center gap-2 touch-press"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-outline-gold px-6 py-3.5 rounded-xl text-sm"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5 pb-4 border-b border-neutral-100">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9B742E]">
                      <Sparkles className="w-3.5 h-3.5 text-[#C59A4E]" />
                      <span>Campaign Enquiry</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#111318]">
                      Tell Us About Your Brand
                    </h2>
                    <p className="text-xs text-[#686E78]">
                      No generic packages or public rate cards — we prepare a tailored proposal for every brand.
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="p-4 rounded-xl bg-[#F7EFE1] border border-[#C59A4E] text-xs text-[#111318]">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Company / Brand Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        placeholder="Your company or brand"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Industry *
                      </label>
                      <select
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      >
                        {industries.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g., Hyderabad"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111318] mb-1.5">
                      Advertising Requirements *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.requirements}
                      onChange={(e) =>
                        setFormData({ ...formData, requirements: e.target.value })
                      }
                      placeholder="Describe your target areas, campaign goals, preferred timeline, or audience..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111318] mb-1.5">
                      Additional Message
                    </label>
                    <textarea
                      rows={3}
                      value={formData.additionalMessage}
                      onChange={(e) =>
                        setFormData({ ...formData, additionalMessage: e.target.value })
                      }
                      placeholder="Anything else our sales team should know..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 touch-press"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? "Submitting Enquiry..." : "Submit Advertising Enquiry"}</span>
                  </button>

                  <p className="text-[11px] text-[#686E78] text-center">
                    Our sales team respects your privacy and will reach out personally via WhatsApp or business email.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
