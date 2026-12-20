"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { MonitorPlay, Rotate3d, ShieldCheck, Radio } from "lucide-react";

interface AutoRickshaw3DProps {
  variant?: "hero" | "showcase";
}

export function AutoRickshaw3D({ variant = "hero" }: AutoRickshaw3DProps) {
  const [viewMode, setViewMode] = useState<"cabin" | "angle">("cabin");
  const [tilt, setTilt] = useState({ rotateX: 4, rotateY: -6 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Math.max(-8, Math.min(8, -y * 12)),
      rotateY: Math.max(-10, Math.min(10, x * 16)),
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 4, rotateY: -6 });
  };

  const isShowcase = variant === "showcase";

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative w-full perspective-1200 select-none"
    >
      {/* Ambient Gold Rim Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#C59A4E]/15 via-transparent to-[#C59A4E]/10 blur-2xl"
      />

      {/* Interactive 3D Chassis Card */}
      <motion.div
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.6 }}
        className={`relative preserve-3d rounded-[28px] overflow-hidden border ${
          isShowcase
            ? "bg-[#151821] border-white/12 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.65)]"
            : "bg-[#0E1015] border-[#C59A4E]/30 shadow-[0_32px_80px_-24px_rgba(14,16,21,0.45)]"
        }`}
      >
        {/* Top Studio Status Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0E1015]/90 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C59A4E] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C59A4E]" />
            </span>
            <span className="text-[11px] font-semibold tracking-wider text-neutral-200 uppercase">
              Admobitics In-Auto Display
            </span>
          </div>

          <div className="inline-flex items-center rounded-lg bg-white/5 p-0.5 border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode("cabin")}
              className={`px-2.5 py-1 rounded-md text-[10px] font-semibold inline-flex items-center gap-1 transition-colors ${
                viewMode === "cabin"
                  ? "bg-[#C59A4E] text-[#0E1015]"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              <MonitorPlay className="w-3 h-3" />
              <span>Live Screen</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("angle")}
              className={`px-2.5 py-1 rounded-md text-[10px] font-semibold inline-flex items-center gap-1 transition-colors ${
                viewMode === "angle"
                  ? "bg-[#C59A4E] text-[#0E1015]"
                  : "text-neutral-300 hover:text-white"
              }`}
            >
              <Rotate3d className="w-3 h-3" />
              <span>3D Concept</span>
            </button>
          </div>
        </div>

        {/* Visual Stage */}
        <div className="relative aspect-[16/10] w-full bg-gradient-to-b from-[#171A24] via-[#101219] to-[#0A0C10] overflow-hidden">
          {/* Studio Grid Floor */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 opacity-25"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(197,154,78,0.22) 1px, transparent 1px), linear-gradient(to top, rgba(197,154,78,0.22) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
              transform: "perspective(420px) rotateX(62deg)",
              transformOrigin: "bottom center",
            }}
          />

          {viewMode === "cabin" ? (
            /* Realistic Passenger Cabin Frame Hosting Actual Screen Footage */
            <div className="relative h-full w-full flex flex-col items-center justify-center p-4 sm:p-6">
              {/* Auto Roof Arch & Partition Silhouette */}
              <div className="absolute inset-x-6 top-3 h-3 rounded-t-full border-t-2 border-x-2 border-white/10" />

              {/* Mounted Display Bezel */}
              <div className="relative w-full max-w-[92%] rounded-2xl p-2 bg-gradient-to-b from-[#2A2F3A] to-[#12141A] border border-[#C59A4E]/45 shadow-[0_24px_60px_-10px_rgba(0,0,0,0.85)]">
                {/* Mounting Brackets */}
                <div className="absolute -top-3 left-10 w-2.5 h-3.5 bg-[#2A2F3A] rounded-t border border-white/15" />
                <div className="absolute -top-3 right-10 w-2.5 h-3.5 bg-[#2A2F3A] rounded-t border border-white/15" />

                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                  <video
                    src="/videos/admobitics-screen-demo.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    aria-label="Real footage of Admobitics passenger-facing digital advertising screen inside an auto-rickshaw"
                  />

                  {/* Subtle Display Overlay Corner Tag */}
                  <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 text-[10px] font-semibold text-white">
                    <Radio className="w-3 h-3 text-[#C59A4E]" />
                    <span>Real In-Auto Unit</span>
                  </div>
                </div>

                {/* Bottom Metallic Hardware Chin */}
                <div className="mt-1.5 flex items-center justify-between px-2 text-[9px] text-neutral-400 tracking-[0.2em] uppercase font-semibold">
                  <span>ADMOBITICS</span>
                  <span className="text-[#C59A4E]">16:9 FULL HD</span>
                </div>
              </div>

              {/* Lower Seat Silhouette */}
              <div className="mt-3 w-[88%] h-3 rounded-full bg-gradient-to-r from-transparent via-black/70 to-transparent blur-[2px]" />
            </div>
          ) : (
            /* Sculpted 3D-Style Auto-Rickshaw Silhouette with Highlighted Screen */
            <div className="relative h-full w-full flex items-center justify-center p-4 sm:p-6">
              <svg
                viewBox="0 0 640 360"
                className="w-full h-full max-w-[580px] drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)]"
                role="img"
                aria-label="3D-style illustration of an auto-rickshaw equipped with the Admobitics passenger-facing digital display"
              >
                <defs>
                  <linearGradient id="bodyGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E2C58A" />
                    <stop offset="50%" stopColor="#C59A4E" />
                    <stop offset="100%" stopColor="#8A6424" />
                  </linearGradient>
                  <linearGradient id="canopyDark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#262B38" />
                    <stop offset="100%" stopColor="#12141B" />
                  </linearGradient>
                  <linearGradient id="cabinGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#C59A4E" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0E1015" stopOpacity="0.92" />
                  </linearGradient>
                </defs>

                {/* Floor Ground Shadow */}
                <ellipse cx="320" cy="306" rx="225" ry="20" fill="#000000" opacity="0.55" />

                {/* Rear Auto Chassis */}
                <path
                  d="M115 245 L115 160 Q115 112 162 96 L395 82 Q445 80 462 128 L508 210 Q518 232 496 248 L135 256 Z"
                  fill="url(#canopyDark)"
                  stroke="#3A4050"
                  strokeWidth="2"
                />

                {/* Side Cutaway Passenger Cabin */}
                <path
                  d="M170 120 L358 106 L378 230 L165 234 Z"
                  fill="url(#cabinGlow)"
                  stroke="#C59A4E"
                  strokeWidth="1.5"
                  strokeOpacity="0.55"
                />

                {/* Gold Accent Lower Body Trim */}
                <path
                  d="M112 214 L506 206 L512 238 Q512 252 492 254 L134 260 Q114 260 112 242 Z"
                  fill="url(#bodyGold)"
                />

                {/* Front Windshield Glass */}
                <path
                  d="M402 96 Q442 98 460 144 L478 190 L414 190 Z"
                  fill="#1C2230"
                  stroke="#646C7E"
                  strokeWidth="2"
                />

                {/* Internal Digital Display Highlight Inside Passenger Cabin */}
                <g transform="translate(278, 134)">
                  <rect
                    x="-4"
                    y="-4"
                    width="90"
                    height="56"
                    rx="7"
                    fill="#C59A4E"
                    opacity="0.24"
                  />
                  <rect
                    x="0"
                    y="0"
                    width="82"
                    height="48"
                    rx="5"
                    fill="#0E1015"
                    stroke="#E2C58A"
                    strokeWidth="2"
                  />
                  <text
                    x="41"
                    y="22"
                    textAnchor="middle"
                    fill="#E2C58A"
                    fontSize="8.5"
                    fontWeight="800"
                    letterSpacing="0.8"
                  >
                    ADMOBITICS
                  </text>
                  <text
                    x="41"
                    y="33"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="6"
                    fontWeight="500"
                    opacity="0.85"
                  >
                    FULL HD AD SCREEN
                  </text>
                  {/* Signal Beam */}
                  <path
                    d="M0 24 L-76 6 L-76 48 Z"
                    fill="#C59A4E"
                    opacity="0.12"
                  />
                </g>

                {/* Passenger Seat Silhouette */}
                <path
                  d="M174 228 L174 168 Q174 156 188 156 L202 156 L202 228 Z"
                  fill="#1E222D"
                  stroke="#3E434D"
                  strokeWidth="1.5"
                />

                {/* Wheels */}
                <g>
                  <circle cx="195" cy="266" r="36" fill="#0B0D12" stroke="#2D323E" strokeWidth="6" />
                  <circle cx="195" cy="266" r="16" fill="#2A2F3A" stroke="#C59A4E" strokeWidth="2.5" />
                  <circle cx="448" cy="268" r="34" fill="#0B0D12" stroke="#2D323E" strokeWidth="6" />
                  <circle cx="448" cy="268" r="15" fill="#2A2F3A" stroke="#C59A4E" strokeWidth="2.5" />
                </g>

                {/* Callout Pin */}
                <g>
                  <line
                    x1="322"
                    y1="130"
                    x2="322"
                    y2="54"
                    stroke="#C59A4E"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle cx="322" cy="130" r="4" fill="#C59A4E" />
                  <rect
                    x="224"
                    y="26"
                    width="196"
                    height="28"
                    rx="14"
                    fill="#0E1015"
                    stroke="#C59A4E"
                    strokeWidth="1.2"
                  />
                  <text
                    x="322"
                    y="44"
                    textAnchor="middle"
                    fill="#E2C58A"
                    fontSize="10"
                    fontWeight="700"
                  >
                    PASSENGER-FACING DIGITAL DISPLAY
                  </text>
                </g>
              </svg>
            </div>
          )}
        </div>

        {/* Bottom Spec Strip */}
        <div className="px-5 py-3.5 bg-[#0E1015] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-neutral-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#C59A4E] shrink-0" />
            <span>Eye-level mounting · Safe & passenger-friendly</span>
          </div>
          <span className="text-[#E2C58A] font-semibold tracking-wide">
            Move cursor to tilt · Interactive View
          </span>
        </div>
      </motion.div>
    </div>
  );
}
