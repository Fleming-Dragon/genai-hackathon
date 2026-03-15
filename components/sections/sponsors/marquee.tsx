"use client";

import { useRef } from "react";
import { motion, useAnimationFrame } from "framer-motion";

// Placeholder sponsor entries — swap these for real <Image> tags
const sponsors = [
  { name: "Google", initial: "G", color: "from-blue-500 to-green-500" },
  { name: "NVIDIA", initial: "NV", color: "from-green-500 to-emerald-600" },
  { name: "Microsoft", initial: "MS", color: "from-blue-600 to-cyan-600" },
  { name: "GitHub", initial: "GH", color: "from-gray-600 to-gray-800" },
  { name: "AWS", initial: "AWS", color: "from-orange-500 to-amber-600" },
  { name: "Meta AI", initial: "M", color: "from-blue-600 to-violet-600" },
  { name: "HCL Tech", initial: "HCL", color: "from-red-600 to-rose-700" },
  { name: "TCS", initial: "TCS", color: "from-indigo-600 to-blue-700" },
];

// Duplicate for seamless loop
const marqueeItems = [...sponsors, ...sponsors];

const SPEED = 0.5; // px per frame (~30px/s)

function MarqueeTrack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);

  useAnimationFrame(() => {
    const el = trackRef.current;
    if (!el) return;
    posRef.current -= SPEED;
    const half = el.scrollWidth / 2;
    if (Math.abs(posRef.current) >= half) {
      posRef.current = 0;
    }
    el.style.transform = `translateX(${posRef.current}px)`;
  });

  return (
    <div ref={trackRef} className="flex items-center gap-6 will-change-transform" style={{ width: "max-content" }}>
      {marqueeItems.map((s, i) => (
        <div
          key={`${s.name}-${i}`}
          className="group flex items-center gap-3 px-5 py-3 glass rounded-xl flex-shrink-0
                     hover:border-white/20 transition-all duration-300"
        >
          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center flex-shrink-0
                           grayscale group-hover:grayscale-0 transition-all duration-400`}>
            <span className="text-white font-black text-[9px]">{s.initial}</span>
          </div>
          <span className="text-slate-500 group-hover:text-slate-300 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300">
            {s.name}
          </span>
        </div>
      ))}
    </div>
  );
}

export function SponsorMarquee() {
  return (
    <div className="py-10 relative overflow-hidden">
      {/* Edge fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }} />

      <div className="overflow-hidden">
        <MarqueeTrack />
      </div>
    </div>
  );
}
