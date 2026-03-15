"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Heart,
  GraduationCap,
  Building,
  Leaf,
  Zap,
  TrendingUp,
} from "lucide-react";

const tracks = [
  {
    icon: Heart,
    title: "AI for Healthcare",
    challenge: "Build AI systems that improve diagnosis, medical accessibility, or patient monitoring.",
    color: "from-rose-500 to-pink-600",
    glow: "rgba(244,63,94,0.3)",
  },
  {
    icon: GraduationCap,
    title: "AI for Education",
    challenge: "Create personalized learning experiences, tutoring bots, or accessibility tools for students.",
    color: "from-amber-500 to-orange-600",
    glow: "rgba(245,158,11,0.3)",
  },
  {
    icon: Building,
    title: "AI for Smart Cities",
    challenge: "Design intelligent systems for urban mobility, public safety, or infrastructure optimization.",
    color: "from-blue-500 to-indigo-600",
    glow: "rgba(59,130,246,0.3)",
  },
  {
    icon: Leaf,
    title: "AI for Climate",
    challenge: "Use AI to model climate data, optimize energy grids, or drive environmental sustainability.",
    color: "from-emerald-500 to-green-600",
    glow: "rgba(16,185,129,0.3)",
  },
  {
    icon: Zap,
    title: "AI for Productivity",
    challenge: "Build tools that automate workflows, enhance creativity, or supercharge knowledge work.",
    color: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.3)",
  },
  {
    icon: TrendingUp,
    title: "AI for Finance",
    challenge: "Develop AI models for financial analysis, fraud detection, or personalized investment guidance.",
    color: "from-cyan-500 to-teal-600",
    glow: "rgba(6,182,212,0.3)",
  },
];

export function Tracks() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="tracks" ref={ref} className="section-light py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Challenge Domains
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            AI Tracks 2026
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Pick your domain. Build your solution. Change your world.
          </motion.p>
        </div>

        {/* Track cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tracks.map((track, i) => (
            <motion.div
              key={track.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
              className="group relative glass glass-hover rounded-2xl p-6 overflow-hidden cursor-default"
              style={{
                ["--track-glow" as string]: track.glow,
              }}
            >
              {/* Background glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ boxShadow: `inset 0 0 30px ${track.glow}` }}
              />

              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${track.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <track.icon size={26} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all duration-300">
                {track.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{track.challenge}</p>

              {/* Corner accent */}
              <div className={`absolute top-0 right-0 w-16 h-16 rounded-bl-full bg-gradient-to-br ${track.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
