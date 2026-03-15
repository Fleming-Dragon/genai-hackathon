"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FileText, Presentation, BookOpen, ClipboardList, Database, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const resources = [
  {
    icon: FileText,
    title: "Problem Statements",
    description: "Official hackathon problem statements across all 6 AI tracks for GenAIthon 2026.",
    type: "PDF",
    color: "from-violet-500 to-purple-600",
    available: false,
  },
  {
    icon: Presentation,
    title: "Pitch Deck Template",
    description: "Professional presentation template to showcase your solution to judges effectively.",
    type: "PPT",
    color: "from-cyan-500 to-blue-600",
    available: false,
  },
  {
    icon: ClipboardList,
    title: "Submission Guidelines",
    description: "Step-by-step instructions for submitting your project, demo video, and documentation.",
    type: "PDF",
    color: "from-emerald-500 to-green-600",
    available: false,
  },
  {
    icon: BookOpen,
    title: "Judging Criteria",
    description: "How your project will be evaluated: innovation, impact, feasibility, and presentation.",
    type: "PDF",
    color: "from-amber-500 to-orange-600",
    available: false,
  },
  {
    icon: Database,
    title: "Starter Dataset Pack",
    description: "Curated public datasets across healthcare, climate, education, and finance domains.",
    type: "ZIP",
    color: "from-rose-500 to-pink-600",
    available: false,
  },
  {
    icon: FileText,
    title: "Mentor Handbook",
    description: "A guide for mentors and participants on how to make the most of mentorship sessions.",
    type: "PDF",
    color: "from-indigo-500 to-violet-600",
    available: false,
  },
];

const typeColors: Record<string, string> = {
  PDF: "bg-red-500/15 text-red-400 border-red-500/20",
  PPT: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  ZIP: "bg-cyan-500/15 text-cyan-400 border-cyan-500/20",
};

export function Resources() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="resources" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-blue-950/5 to-background" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            For Participants
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-title text-white mb-4"
          >
            Resources & Downloads
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="body-text text-slate-500 max-w-xl mx-auto"
          >
            Everything you need to prepare, build, and present your GenAIthon 2026 project.
          </motion.p>
        </div>

        {/* Resource grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {resources.map((resource, i) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 * i + 0.2, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              className="group glass rounded-2xl p-5 flex flex-col gap-4 overflow-hidden relative cursor-default"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 30px rgba(139,92,246,0.15), 0 0 0 1px rgba(139,92,246,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "";
              }}
            >
              {/* Gradient hover bleed */}
              <div className={`absolute inset-0 bg-gradient-to-br ${resource.color} opacity-0 group-hover:opacity-[0.07] transition-opacity duration-500`} />

              <div className="flex items-start justify-between">
                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${resource.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                  <resource.icon size={20} className="text-white" />
                </div>

                {/* File type badge */}
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${typeColors[resource.type]}`}>
                  {resource.type}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-white font-bold text-[15px] mb-1.5">{resource.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{resource.description}</p>
              </div>

              {/* Download button */}
              <Button
                size="sm"
                disabled={!resource.available}
                className={`w-full text-xs font-semibold h-8 ${
                  resource.available
                    ? `bg-gradient-to-r ${resource.color} hover:opacity-90 text-white`
                    : "bg-white/5 text-slate-600 border border-white/10 cursor-not-allowed"
                }`}
              >
                <Download size={12} className="mr-1.5" />
                {resource.available ? "Download" : "Coming Soon"}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center text-slate-600 text-xs mt-8"
        >
          📋 All resources will be released closer to the event date. Subscribe to stay notified.
        </motion.p>
      </div>
    </section>
  );
}
