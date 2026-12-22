"use client";

import React, { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  Send,
  Clock,
  UserCheck,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    enquiryType: "general",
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
        body: JSON.stringify({ type: "contact", data: formData }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const err = await res.json().catch(() => ({}));
        setErrorMessage(
          err.details || err.error || "Message could not be sent. Please connect via WhatsApp."
        );
      }
    } catch {
      setErrorMessage(
        "Unable to reach the server. Please connect directly via WhatsApp."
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
            Contact Us
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Connect With Admobitics
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
            Reach our team directly for advertising consultations, strategic partnerships, media enquiries, or general support.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Official Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-neutral-200 p-8 space-y-6 shadow-sm">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9B742E]">
                  Official Entity
                </span>
                <h2 className="text-xl font-extrabold text-[#111318]">
                  {siteConfig.name}
                </h2>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-100 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111318]">Company Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-sm text-[#9B742E] hover:underline font-semibold"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111318]">Contact Number</p>
                    <a
                      href={`tel:+${siteConfig.contact.whatsappRaw}`}
                      className="text-sm text-[#3E434D] hover:text-[#111318] font-medium"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111318]">Business Address</p>
                    <p className="text-sm text-[#3E434D]">
                      {siteConfig.contact.registeredAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#111318]">Business Hours</p>
                    <p className="text-sm text-[#3E434D]">
                      {siteConfig.contact.operatingHours}
                    </p>
                  </div>
                </div>

                {siteConfig.contact.social.instagram && (
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F7EFE1] text-[#9B742E] flex items-center justify-center shrink-0">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#111318]">Instagram</p>
                      <a
                        href={siteConfig.contact.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#9B742E] hover:underline font-semibold"
                      >
                        @hinopt_official
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-neutral-100">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(
                    siteConfig.whatsappMessages.general
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 touch-press"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Leadership Lines */}
            <div className="bg-white rounded-3xl border border-neutral-200 p-7 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9B742E]">
                <UserCheck className="w-4 h-4 text-[#C59A4E]" />
                <span>Direct Leadership Contacts</span>
              </div>
              <div className="space-y-3">
                {siteConfig.founders.map((f) => (
                  <div
                    key={f.name}
                    className="flex items-center justify-between text-xs pb-2.5 border-b border-neutral-100 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="font-bold text-[#111318]">{f.name}</p>
                      <p className="text-[#686E78]">{f.title}</p>
                    </div>
                    <a
                      href={`tel:+${f.rawPhone}`}
                      className="font-semibold text-[#9B742E] hover:underline"
                    >
                      {f.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* General Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm p-7 sm:p-10">
              {submitted ? (
                <div className="text-center py-12 space-y-5">
                  <div className="w-16 h-16 rounded-full bg-[#F7EFE1] border border-[#C59A4E]/45 text-[#9B742E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#111318]">
                    Message Received
                  </h2>
                  <p className="text-sm text-[#3E434D] max-w-md mx-auto leading-relaxed">
                    Thank you for contacting Admobitics. Our team has received your message and will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-outline-gold px-6 py-3 rounded-xl text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-1.5 pb-4 border-b border-neutral-100">
                    <h2 className="text-2xl font-extrabold text-[#111318]">
                      Send Us a Message
                    </h2>
                    <p className="text-xs text-[#686E78]">
                      All submissions go straight to our admin dashboard for quick follow-up.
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
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Organization
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) =>
                          setFormData({ ...formData, organization: e.target.value })
                        }
                        placeholder="Company name (optional)"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111318] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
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

                  <div>
                    <label className="block text-xs font-bold text-[#111318] mb-1.5">
                      Enquiry Category
                    </label>
                    <select
                      value={formData.enquiryType}
                      onChange={(e) =>
                        setFormData({ ...formData, enquiryType: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors"
                    >
                      <option value="general">General Enquiry</option>
                      <option value="advertising">Advertising Enquiry</option>
                      <option value="partnership">Partnership / Franchise</option>
                      <option value="investor">Investor / Corporate Relations</option>
                      <option value="media">Media & Press</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#111318] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-[#FAFAF9] text-sm focus:outline-none focus:border-[#C59A4E] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full py-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60 touch-press"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? "Sending Message..." : "Send Message"}</span>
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
