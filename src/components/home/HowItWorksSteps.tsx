import React from "react";
import {
  Briefcase,
  Layers,
  MonitorPlay,
  Users,
  BarChart3,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Advertisers Approach Admobitics",
    description:
      "Brands share campaign objectives, preferred city corridors, and schedule requirements with our team.",
    icon: Briefcase,
  },
  {
    number: "02",
    title: "We Design & Schedule Ads",
    description:
      "Our team prepares display-ready creative formats and schedules campaigns across our digital network.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Screens Showcase Ads Inside Autos",
    description:
      "Our passenger-facing HD displays deliver crisp brand visuals smoothly throughout active city routes.",
    icon: MonitorPlay,
  },
  {
    number: "04",
    title: "Passengers View During Journeys",
    description:
      "Daily commuters experience uninterrupted, eye-level brand exposure during every ride across the city.",
    icon: Users,
  },
  {
    number: "05",
    title: "Performance Reports Delivered",
    description:
      "Advertisers receive structured campaign summaries and performance reports upon completion.",
    icon: BarChart3,
  },
];

export function HowItWorksSteps() {
  return (
    <section className="py-24 bg-[#F3F2EE] border-b border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B742E]">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#111318] leading-tight">
            From Brief to Citywide Impact in Five Clear Steps
          </h2>
          <p className="text-base text-[#3E434D] leading-relaxed">
            A streamlined, technology-enabled operating model built for clarity, reliability, and effortless execution.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[52px] left-[8%] right-[8%] h-px bg-gradient-to-r from-[#C59A4E]/15 via-[#C59A4E]/55 to-[#C59A4E]/15"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 relative">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="card-corporate rounded-2xl p-6 flex flex-col justify-between relative"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#0E1015] text-[#E2C58A] flex items-center justify-center shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-extrabold tracking-[0.16em] text-[#C59A4E]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#111318] leading-snug mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#686E78] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
