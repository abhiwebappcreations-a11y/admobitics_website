"use client";

import React, { useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Send,
  Sparkles,
  Users,
  Rocket,
  Compass,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const focusAreas = [
  {
    title: "Sales & Brand Partnerships",
    type: "Full-Time · Hyderabad",
    description:
      "Connect with local businesses, agencies, and enterprise brands to build tailored mobility advertising campaigns.",
  },
  {
    title: "Operations & Fleet Relations",
    type: "Full-Time · Hyderabad",
    description:
      "Oversee display installations, partner onboarding, hardware reliability, and route coverage quality.",
  },
  {
    title: "Creative & Motion Design",
    type: "Full-Time / Freelance",
    description:
      "Design crisp, silent-first 16:9 digital advertisements engineered for passenger attention inside transit vehicles.",
  },
  {
    title: "Technology & Product",
    type: "Full-Time / Internship",
    description:
      "Help develop our scheduling platform, reporting dashboards, and digital advertising infrastructure.",
  },
];

export default function CareersPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "Sales & Brand Partnerships",
    city: "Hyderabad",
    experience: "",
    resumeUrl: "",
    coverNote: "",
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
        body: JSON.stringify({ type: "career", data: formData }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        const err = await res.json().catch(() => ({}));
        setErrorMessage(
          err.details ||
            err.error ||
            "Application could not be submitted. Please email your resume to admobitics@gmail.com."
        );
      }
    } catch {
      setErrorMessage(
        "Unable to connect right now. Please email your resume directly to admobitics@gmail.com."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#FAFAF9]">
      {/* Header */}
      <section className="bg-[#0E1015] bg-grid-dark text-white py-20 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#E2C58A]">
            Careers
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Build the Next Chapter of Outdoor Media With Us
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            We welcome ambitious builders, storytellers, technologists, and operators who want to shape mobility-based digital advertising in India.
          </p>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-16 bg-white border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Rocket,
                title: "High-Ownership Culture",
                desc: "Work directly alongside leadership on products, partnerships, and real-world city deployments.",
              },
              {
                icon: Compass,
                title: "Ground-Floor AdTech",
                desc: "Help define the standards for connected mobility digital media from the earliest growth stage.",
              },
              {
                icon: Users,
                title: "Merit & Integrity",
                desc: "Transparent communication, accountability, and practical execution guide everything we build.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-corporate rounded-2xl p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-base font-bold text-[#111318]">{item.title}</h2>
                  <p className="text-sm text-[#3E434D] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Focus Areas + Application Form */}
      <section className="py-20 bg-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Roles List */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
                Opportunities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111318]">
                Areas We Hire For
              </h2>
              <p className="text-sm text-[#3E434D]">
                Select a role below to pre-fill the application form, or submit a general profile.
              </p>
            </div>

            <div className="space-y-4">
              {focusAreas.map((area) => (
                <button
                  key={area.title}
                  type="button"
                  onClick={() => setFormData((p) => ({ ...p, role: area.title }))}
                  className={`w-full text-left rounded-2xl p-5 border transition-all ${
                    formData.role === area.title
                      ? "bg-[#0E1015] text-white border-[#C59A4E]"
                      : "bg-white text-[#111318] border-neutral-200 hover:border-[#C59A4E]/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold">{area.title}</h3>
                      <p
                        className={`text-xs mt-1 ${
                          formData.role === area.title ? "text-[#E2C58A]" : "text-[#9B742E]"
                        }`}
                      >
                        {area.type}
                      </p>
                    </div>
                    <Briefcase
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        formData.role === area.title ? "text-[#C59A4E]" : "text-neutral-400"
                      }`}
                    />
                  </div>
                  <p
                    className={`text-xs mt-2.5 leading-relaxed ${
                      formData.role === area.title ? "text-neutral-300" : "text-[#686E78]"
                    }`}
                  >
                    {area.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm p-7 sm:p-10">
              {submitted ? (
                <div className="text-center py-10 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#F7EFE1] border border-[#C59A4E]/40 text-[#9B742E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#111318]">
                    Application Received
                  </h2>
                  <p className="text-sm text-[#3E434D] max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.fullName}. Your application for{" "}
                    <strong>{formData.role}</strong> has been stored in our recruitment dashboard. Our team will reach out if there is a strong match.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
                        `Hello Admobitics team, I just submitted a career application for ${formData.role}. My name is ${formData.fullName}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold px-6 py-3 rounded-xl text-sm inline-flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Connect on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-outline-gold px-6 py-3 rounded-xl text-sm"
                    >
                      Submit Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5 pb-4 border-b border-neutral-100">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9B742E]">
                      <Sparkles className="w-3.5 h-3.5 text-[#C59A4E]" />
                      <span>Simple Application</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#111318]">
                      Apply to Join Admobitics
                    </h2>
                    <p className="text-xs text-[#686E78]">
                      Share your details and a link to your resume (Google Drive, Dropbox, LinkedIn, or portfolio).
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
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Role / Department *
                      </label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      >
                        {focusAreas.map((a) => (
                          <option key={a.title} value={a.title}>
                            {a.title}
                          </option>
                        ))}
                        <option value="General Talent Pool">General Talent Pool</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Experience
                      </label>
                      <input
                        type="text"
                        value={formData.experience}
                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                        placeholder="e.g., Fresher / 2 years"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111318] mb-1.5">
                      Resume / Portfolio Link *
                    </label>
                    <input
                      type="url"
                      required
                      value={formData.resumeUrl}
                      onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                      placeholder="https://drive.google.com/... or https://linkedin.com/in/..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111318] mb-1.5">
                      Short Introduction
                    </label>
                    <textarea
                      rows={4}
                      value={formData.coverNote}
                      onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                      placeholder="Tell us briefly why you'd like to build with Admobitics..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 touch-press"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? "Submitting Application..." : "Submit Application"}</span>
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
