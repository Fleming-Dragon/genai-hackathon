"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Lightbulb, Users2, Handshake } from "lucide-react";

const highlights = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Tackle real-world problems with cutting-edge Generative AI solutions across impactful domains.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Users2,
    title: "Collaboration",
    description: "Work across disciplines — developers, designers, and domain experts building together.",
    color: "from-purple-500 to-violet-600",
  },
  {
    icon: Handshake,
    title: "Industry Mentorship",
    description: "Get guidance from senior engineers, researchers, and product leaders from top AI companies.",
    color: "from-cyan-500 to-blue-600",
  },
];

export function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" ref={ref} className="section-light py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="container px-4 mx-auto relative">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* LEFT: Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4"
            >
              About GenAIthon
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight"
            >
              More Than a Hackathon.{" "}
              <span className="animated-gradient-text">A Movement.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-6"
            >
              GenAIthon is a student-led AI innovation hackathon designed to connect
              developers, researchers, and companies to build real-world AI solutions
              that make an immediate impact.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-slate-500 leading-relaxed mb-8"
            >
              Organized by <span className="text-purple-400 font-medium">Matoshri ACM Student Chapter</span> in
              collaboration with <span className="text-cyan-400 font-medium">MVP&apos;s KBT ACM Student Chapter</span>,
              GenAIthon 2026 brings together India&apos;s brightest young minds to push the frontier of
              Generative AI — from healthcare to smart cities, from education to climate.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              {["Generative AI", "Student-Led", "Industry Mentors", "Real World Impact"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full text-sm font-medium bg-purple-500/10 border border-purple-500/25 text-purple-300"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Animated visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center h-64 lg:h-96"
          >
            {/* Animated concentric rings */}
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-purple-500/20"
                style={{
                  width: `${(i + 1) * 22 + 20}%`,
                  height: `${(i + 1) * 22 + 20}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
                animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                transition={{ duration: 20 + i * 8, repeat: Infinity, ease: "linear" }}
              />
            ))}
            {/* Center glow orb */}
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 opacity-80 blur-sm animate-pulse-glow flex items-center justify-center z-10">
              <span className="text-white text-3xl font-black drop-shadow-lg">AI</span>
            </div>
            {/* Floating dots */}
            {[
              { top: "10%", left: "20%", color: "bg-purple-400" },
              { top: "15%", right: "15%", color: "bg-cyan-400" },
              { bottom: "20%", left: "15%", color: "bg-violet-400" },
              { bottom: "10%", right: "25%", color: "bg-emerald-400" },
            ].map((dot, i) => (
              <motion.div
                key={i}
                className={`absolute w-3 h-3 rounded-full ${dot.color} opacity-70`}
                style={{ top: dot.top, left: dot.left, right: dot.right, bottom: dot.bottom }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </motion.div>
        </div>

        {/* Highlight cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group glass glass-hover rounded-2xl p-6 relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <item.icon size={22} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
