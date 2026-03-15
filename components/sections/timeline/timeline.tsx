"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRef } from "react";
import { Calendar, ChevronRight } from "lucide-react";

const milestones = [
  {
    date: "TBA 2026",
    title: "Registrations Open",
    description: "Form teams of 2–4 members and submit your initial idea on Unstop.",
    status: "upcoming",
  },
  {
    date: "TBA 2026",
    title: "Shortlisting & Results",
    description: "Submitted proposals reviewed by expert panel. Shortlisted teams notified.",
    status: "upcoming",
  },
  {
    date: "TBA 2026",
    title: "Mentor Sessions",
    description: "Selected teams get exclusive mentoring from industry engineers and researchers.",
    status: "upcoming",
  },
  {
    date: "TBA 2026",
    title: "Hackathon Weekend",
    description: "48-hour in-person hackathon at Nashik. Build, iterate, and demo your AI solution.",
    status: "upcoming",
  },
  {
    date: "TBA 2026",
    title: "Final Demo Day",
    description: "Present your project to an industry jury. Top projects win prizes and recognition.",
    status: "upcoming",
  },
];

function TimelineDot({ color }: { color: string }) {
  return (
    <div className="relative flex items-center justify-center w-10 h-10">
      <div className={`absolute w-10 h-10 rounded-full ${color} opacity-20 animate-ping`} style={{ animationDuration: "2s" }} />
      <div className={`w-5 h-5 rounded-full ${color} border-2 border-background shadow-lg`} />
    </div>
  );
}

export function Timeline() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const lineRef = useRef<HTMLDivElement>(null);

  return (
    <section id="timeline" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-950/10 to-background" />
      <div className="absolute inset-0 bg-grid opacity-15" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Event Schedule
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            The Journey to Demo Day
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            From registration to final presentations — every milestone on your hackathon journey.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto" ref={lineRef}>
          {/* Animated center line */}
          <motion.div
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 via-cyan-500 to-purple-600 origin-top md:-translate-x-1/2"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            style={{ transformOrigin: "top" }}
          />

          <div className="space-y-12 md:space-y-0">
            {milestones.map((event, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="relative md:flex md:items-center md:justify-between md:gap-8"
                >
                  {/* Mobile layout: left-aligned */}
                  <div className="pl-16 md:hidden">
                    <div className="absolute left-0 top-0">
                      <TimelineDot color="bg-purple-500" />
                    </div>
                    <div className="glass rounded-xl p-4">
                      <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-1">
                        <Calendar size={12} />
                        {event.date}
                      </div>
                      <h3 className="text-white font-bold mb-1">{event.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{event.description}</p>
                    </div>
                  </div>

                  {/* Desktop layout: alternating */}
                  <div className={`hidden md:flex w-full items-center ${isLeft ? "flex-row" : "flex-row-reverse"} gap-0`}>
                    <div className={`w-[calc(50%-2.5rem)] ${isLeft ? "text-right pr-8" : "text-left pl-8"}`}>
                      <motion.div
                        className="group glass glass-hover rounded-2xl p-5 inline-block w-full cursor-default"
                        whileHover={{ y: -4 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <div className={`flex items-center gap-2 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-2 ${isLeft ? "justify-end" : "justify-start"}`}>
                          <Calendar size={12} />
                          {event.date}
                        </div>
                        <h3 className="text-white font-bold text-lg mb-2">{event.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{event.description}</p>
                        <div className={`flex items-center gap-1 mt-3 text-purple-400 text-xs group-hover:gap-2 transition-all ${isLeft ? "justify-end" : "justify-start"}`}>
                          <span className="font-medium">Coming Soon</span>
                          <ChevronRight size={12} />
                        </div>
                      </motion.div>
                    </div>

                    {/* Center dot */}
                    <div className="flex items-center justify-center w-20 flex-shrink-0 z-10">
                      <TimelineDot color="bg-purple-500" />
                    </div>

                    <div className="w-[calc(50%-2.5rem)]" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
