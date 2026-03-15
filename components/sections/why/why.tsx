"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Zap, Building2, GraduationCap } from "lucide-react";

const cards = [
  {
    icon: Zap,
    title: "AI Innovation",
    description:
      "Real problems demand real solutions. GenAIthon challenges participants to build production-ready AI applications that create measurable impact across critical domains.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Building2,
    title: "Industry Collaboration",
    description:
      "Direct access to engineers, product leaders, and researchers from India's top technology companies — mentoring, judging, and investing in the next generation.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: GraduationCap,
    title: "Student Talent",
    description:
      "India produces 1.5 million engineering graduates annually. GenAIthon identifies the top 1% — those who can ship AI under pressure, in 48 hours, with real-world impact.",
    color: "from-emerald-500 to-teal-600",
  },
];

export function WhyMatters() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 });

  return (
    <section id="why" ref={ref} className="section-light py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="container px-4 mx-auto relative">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-purple-400 text-sm font-semibold uppercase tracking-widest mb-4"
        >
          The Bigger Question
        </motion.p>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="section-title text-white text-center mb-4"
        >
          Why GenAIthon Matters
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="body-text text-slate-500 text-center max-w-2xl mx-auto mb-16"
        >
          GenAIthon isn&apos;t just a hackathon. It&apos;s the answer to three questions every stakeholder in India&apos;s AI ecosystem is asking.
        </motion.p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="group glass glass-hover rounded-2xl p-7 relative overflow-hidden cursor-default"
            >
              {/* Subtle gradient bleed on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500`} />

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <card.icon size={22} className="text-white" />
              </div>

              <h3 className="text-white font-bold text-lg mb-3">{card.title}</h3>
              <p className="body-text text-slate-400 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
