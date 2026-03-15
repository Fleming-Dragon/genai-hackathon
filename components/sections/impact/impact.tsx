"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Users, FolderGit2, BrainCircuit, Building2, Trophy } from "lucide-react";

const metrics = [
  { icon: Users, label: "Participants", value: 120, suffix: "+", color: "from-violet-500 to-purple-600" },
  { icon: FolderGit2, label: "Projects Built", value: 40, suffix: "+", color: "from-cyan-500 to-blue-600" },
  { icon: BrainCircuit, label: "Expert Mentors", value: 12, suffix: "+", color: "from-emerald-500 to-green-600" },
  { icon: Trophy, label: "AI Tracks", value: 5, suffix: "+", color: "from-amber-500 to-orange-600" },
  { icon: Building2, label: "Industry Partners", value: 6, suffix: "+", color: "from-pink-500 to-rose-600" },
];

function useCounter(target: number, active: boolean, delay: number = 0) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timeout = setTimeout(() => {
      const duration = 1200;
      const start = performance.now();
      const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

      const tick = (now: number) => {
        const elapsed = Math.min((now - start) / duration, 1);
        setCount(Math.round(easeOutExpo(elapsed) * target));
        if (elapsed < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(timeout);
  }, [active, target, delay]);

  return count;
}

function MetricCard({
  icon: Icon,
  label,
  value,
  suffix,
  color,
  delay,
  inView,
}: (typeof metrics)[0] & { delay: number; inView: boolean }) {
  const count = useCounter(value, inView, delay * 1000);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
      className="group relative glass rounded-2xl p-5 flex flex-col items-center text-center cursor-default overflow-hidden"
      style={{ transition: "box-shadow 0.3s" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 40px rgba(139,92,246,0.2), 0 0 0 1px rgba(139,92,246,0.2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = "";
      }}
    >
      {/* Hover gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500`} />

      {/* Icon */}
      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={20} className="text-white" />
      </div>

      {/* Counter */}
      <div className="metric-number text-white mb-1">
        {count}
        <span className="text-3xl">{suffix}</span>
      </div>

      {/* Label */}
      <p className="metric-label text-slate-500">{label}</p>
    </motion.div>
  );
}

export function Impact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="impact" ref={ref} className="section-dark py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-15" />

      <div className="container px-4 mx-auto relative">
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            By The Numbers
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-title text-white mb-3"
          >
            GenAIthon 2025 Impact
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="body-text text-slate-500 max-w-lg mx-auto"
          >
            One event. Hundreds of ideas. Real industry connections.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {metrics.map((m, i) => (
            <MetricCard key={m.label} {...m} delay={0.08 * i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
