"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { GraduationCap, Brain, Building2, Users, Star, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  {
    icon: GraduationCap,
    value: 70,
    suffix: "%",
    label: "Computer Engineering Students",
    detail: "Core technical foundation across CE, CSE, and IT branches",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Brain,
    value: 40,
    suffix: "%",
    label: "AI / ML Specialization",
    detail: "Developers actively working with models, datasets, and APIs",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Building2,
    value: 20,
    suffix: "+",
    label: "Colleges Represented",
    detail: "Diverse talent from institutions across Maharashtra",
    color: "from-emerald-500 to-green-600",
  },
  {
    icon: Star,
    value: 60,
    suffix: "%",
    label: "Final-Year & Pre-Placement",
    detail: "Ready for internships and full-time roles immediately",
    color: "from-amber-500 to-orange-600",
  },
];

const profiles = [
  { title: "AI/ML Engineers", icons: "🤖", description: "Build models, fine-tune LLMs, deploy AI pipelines" },
  { title: "Full-Stack Developers", icons: "⚡", description: "React, Next.js, Node.js, API integration" },
  { title: "Data Scientists", icons: "📊", description: "Statistical analysis, visualization, prediction modeling" },
  { title: "Cloud & DevOps", icons: "☁️", description: "AWS, Docker, CI/CD, infrastructure automation" },
];

function useCounter(target: number, active: boolean, delay: number = 0) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const timeout = setTimeout(() => {
      const duration = 1400;
      const start = performance.now();
      const ease = (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        setCount(Math.round(ease(p) * target));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(timeout);
  }, [active, target, delay]);
  return count;
}

function StatCard({ stat, index, inView }: { stat: typeof stats[0]; index: number; inView: boolean }) {
  const count = useCounter(stat.value, inView, index * 150);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1 * index, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, transition: { type: "spring", stiffness: 300 } }}
      className="group glass glass-hover rounded-2xl p-5 relative overflow-hidden"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500`} />
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
        <stat.icon size={18} className="text-white" />
      </div>
      <div className="text-4xl md:text-5xl font-bold text-white mb-1 tabular-nums">
        {count}<span className="text-2xl">{stat.suffix}</span>
      </div>
      <p className="text-white font-semibold text-sm mb-2">{stat.label}</p>
      <p className="text-slate-500 text-xs leading-relaxed">{stat.detail}</p>
    </motion.div>
  );
}

export function TalentPipeline() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="talent" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-violet-950/8 to-background" />
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-600/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            For Sponsors & Recruiters
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-title text-white mb-4"
          >
            Meet the AI Talent Pipeline
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="body-text text-slate-500 max-w-2xl mx-auto"
          >
            GenAIthon puts you directly in front of India&apos;s emerging generation of AI engineers — before the market does.
          </motion.p>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          {/* Left — stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} index={i} inView={inView} />
            ))}
          </div>

          {/* Right — narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white leading-tight">
              Not just participants — <span className="animated-gradient-text">future engineers.</span>
            </h3>
            <p className="body-text text-slate-400 leading-relaxed">
              GenAIthon attracts the top technical talent from engineering colleges across Maharashtra. These are developers who build AI applications under pressure, work in teams, and present solutions to industry experts.
            </p>
            <p className="body-text text-slate-400 leading-relaxed">
              A significant portion are final-year students in active placement season — making GenAIthon one of the most direct talent discovery channels available to technology companies in this region.
            </p>

            {/* Developer profiles */}
            <div className="space-y-3 pt-2">
              {profiles.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                  className="flex items-start gap-3 glass rounded-xl p-3.5"
                >
                  <span className="text-xl leading-none mt-0.5">{p.icons}</span>
                  <div>
                    <p className="text-white font-semibold text-sm">{p.title}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{p.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <Button
                className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold shadow-[0_0_20px_rgba(124,58,237,0.35)] hover:shadow-[0_0_35px_rgba(124,58,237,0.55)] hover:scale-[1.03] transition-all duration-300"
                onClick={() => document.getElementById("sponsorship")?.scrollIntoView({ behavior: "smooth" })}
              >
                <TrendingUp size={15} className="mr-2" />
                View Sponsorship Opportunities
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
