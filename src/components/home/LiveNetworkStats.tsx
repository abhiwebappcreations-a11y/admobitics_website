"use client";

import React, { useEffect, useState } from "react";
import { Monitor, MapPin, Users, CarFront } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { siteConfig, type NetworkStats } from "@/config/site";

export function LiveNetworkStats({ dark = true }: { dark?: boolean }) {
  const [stats, setStats] = useState<NetworkStats>(siteConfig.defaultStats);

  useEffect(() => {
    let active = true;
    fetch("/api/stats")
      .then((res) => res.json())
      .then((payload) => {
        if (active && payload?.stats) {
          setStats(payload.stats);
        }
      })
      .catch(() => {
        // Keep verified fallback stats silently
      });
    return () => {
      active = false;
    };
  }, []);

  const metrics = [
    {
      label: "Total Digital Screens",
      value: stats.totalScreens,
      suffix: "",
      caption: "Operational in-auto display units",
      icon: Monitor,
    },
    {
      label: "Cities Covered",
      value: stats.citiesCovered,
      suffix: "",
      caption: "Currently active in Hyderabad",
      icon: MapPin,
    },
    {
      label: "Monthly Passenger Reach",
      value: stats.monthlyPassengerReach,
      suffix: "+",
      fallback: "Pilot Phase",
      caption: "Updated from verified reporting",
      icon: Users,
    },
    {
      label: "Active Mobility Partners",
      value: stats.activeMobilityPartners,
      suffix: "",
      caption: "Registered vehicle partners",
      icon: CarFront,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <div
            key={metric.label}
            className={`rounded-2xl p-6 sm:p-7 ${
              dark ? "card-obsidian" : "card-corporate"
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                  dark
                    ? "bg-[#C59A4E]/15 text-[#E2C58A] border border-[#C59A4E]/25"
                    : "bg-[#F7EFE1] text-[#9B742E] border border-[#C59A4E]/25"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span
                className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                  dark ? "text-[#C59A4E]" : "text-[#9B742E]"
                }`}
              >
                Live
              </span>
            </div>

            <div
              className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${
                dark ? "text-white" : "text-[#111318]"
              }`}
            >
              <AnimatedCounter
                value={metric.value}
                suffix={metric.suffix}
                fallbackText={metric.fallback}
              />
            </div>

            <p
              className={`text-sm font-bold mt-2 ${
                dark ? "text-neutral-200" : "text-[#111318]"
              }`}
            >
              {metric.label}
            </p>
            <p
              className={`text-xs mt-1 leading-relaxed ${
                dark ? "text-neutral-400" : "text-[#686E78]"
              }`}
            >
              {metric.caption}
            </p>
          </div>
        );
      })}
    </div>
  );
}
