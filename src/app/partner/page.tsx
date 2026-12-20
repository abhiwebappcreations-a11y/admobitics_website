"use client";

import React, { useState } from "react";
import {
  Handshake,
  Building2,
  CarFront,
  TrendingUp,
  CheckCircle2,
  Send,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const partnershipTypes = [
  "Franchise / City Expansion",
  "Business Collaboration",
  "Auto / Fleet Mobility Partner",
  "Advertising Agency Partnership",
  "Technology & Hardware Vendor",
  "Strategic Investor Enquiry",
];

export default function PartnerPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    city: "Hyderabad",
    partnershipType: "Business Collaboration",
    message: "",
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
        body: JSON.stringify({ type: "partner", data: formData }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const err = await res.json().catch(() => ({}));
        setErrorMessage(
          err.details ||
            err.error ||
            "Could not submit partnership enquiry right now. Please reach out on WhatsApp."
        );
      }
    } catch {
      setErrorMessage(
        "Unable to connect right now. Please reach out directly via WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappSummary = `Hello Admobitics team, I submitted a Partnership Enquiry.\nName: ${formData.fullName}\nType: ${formData.partnershipType}\nCity: ${formData.city}`;

  return (
    <div className="bg-[#FAFAF9]">
      {/* Header */}
      <section className="bg-[#0E1015] bg-grid-dark text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
            Partners
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Grow With the Future of Mobility Media
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            Whether you are exploring a franchise, business collaboration, agency alliance, or fleet partnership, Admobitics welcomes serious long-term partners.
          </p>
        </div>
      </section>

      {/* Partnership Categories + Form */}
      <section className="py-20 bg-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Categories */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
                Collaboration Tracks
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318]">
                Ways to Partner With Us
              </h2>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: Building2,
                  title: "Franchise & City Expansion",
                  desc: "Collaborate with us to introduce Admobitics digital mobility displays in new cities and regions.",
                },
                {
                  icon: Handshake,
                  title: "Business & Agency Collaborations",
                  desc: "Strategic media buying partnerships, corporate activations, and co-branded opportunities.",
                },
                {
                  icon: CarFront,
                  title: "Mobility & Fleet Partners",
                  desc: "Vehicle owners and auto-rickshaw operators interested in hosting Admobitics digital screens.",
                },
                {
                  icon: TrendingUp,
                  title: "Strategic & Ecosystem Alliances",
                  desc: "Technology, hardware, and long-term growth partners aligned with our mobility vision.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl p-5 border border-neutral-200 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0E1015] text-[#E2C58A] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#111318]">{item.title}</h3>
                      <p className="text-xs text-[#686E78] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm p-7 sm:p-10">
              {submitted ? (
                <div className="text-center py-12 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#F7EFE1] border border-[#C59A4E]/45 text-[#9B742E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318]">
                    Partnership Enquiry Received
                  </h2>
                  <p className="text-sm text-[#3E434D] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. Our partnerships team has received your enquiry under{" "}
                    <strong>{formData.partnershipType}</strong> and will get in touch shortly.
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
                      <span>Message on WhatsApp</span>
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
                      <span>Partnership Enquiry</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#111318]">
                      Start a Partnership Discussion
                    </h2>
                    <p className="text-xs text-[#686E78]">
                      Include franchise, business collaboration, fleet, or agency enquiries using the category selector below.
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
                        Company Name <span className="text-[#686E78] font-normal">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        placeholder="Organization or firm"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="Hyderabad"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Partnership Type *
                      </label>
                      <select
                        value={formData.partnershipType}
                        onChange={(e) =>
                          setFormData({ ...formData, partnershipType: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      >
                        {partnershipTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111318] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your background, city, or how you'd like to collaborate with Admobitics..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 touch-press"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? "Submitting Enquiry..." : "Submit Partnership Enquiry"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
