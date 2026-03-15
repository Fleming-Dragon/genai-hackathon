"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Github, ExternalLink, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    rank: "🥇",
    title: "MediScan AI",
    team: "Team NeuroPilot",
    track: "AI for Healthcare",
    problem: "Built an AI diagnostic tool that analyzes X-rays and MRI scans to detect early signs of pneumonia and tumors with 94% accuracy using generative models.",
    github: "#",
    demo: "#",
    tags: ["Computer Vision", "Medical AI", "PyTorch"],
    color: "from-amber-500 to-yellow-600",
    glowColor: "rgba(245,158,11,0.3)",
  },
  {
    rank: "🥈",
    title: "EduPath",
    team: "Team Synapse",
    track: "AI for Education",
    problem: "Personalized AI tutor that adapts curricula in real-time based on learning gaps, student performance history, and concept mastery using LLMs.",
    github: "#",
    demo: "#",
    tags: ["LLM", "RAG", "Next.js"],
    color: "from-slate-400 to-slate-600",
    glowColor: "rgba(148,163,184,0.3)",
  },
  {
    rank: "🥉",
    title: "CarbonLens",
    team: "Team GreenMind",
    track: "AI for Climate",
    problem: "AI-powered satellite data analyzer that measures carbon sequestration across forest regions and predicts deforestation risk zones.",
    github: "#",
    demo: "#",
    tags: ["Satellite AI", "Geospatial", "TensorFlow"],
    color: "from-amber-700 to-orange-800",
    glowColor: "rgba(180,83,9,0.3)",
  },
];

export function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-amber-950/5 to-background" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Proof of Innovation
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            GenAIthon 2025 — Winning Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            Real problems. Real solutions. These teams built production-ready AI applications in just 48 hours.
          </motion.p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 * i + 0.3, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative glass rounded-2xl overflow-hidden flex flex-col cursor-default"
              style={{
                boxShadow: `0 0 0 1px rgba(255,255,255,0.05)`,
                transition: "box-shadow 0.3s, transform 0.3s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${project.glowColor}, 0 0 0 1px rgba(255,255,255,0.1)`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 0 1px rgba(255,255,255,0.05)`;
              }}
            >
              {/* Top accent bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${project.color}`} />

              <div className="p-6 flex flex-col flex-1">
                {/* Rank + track */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{project.rank}</span>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-400">
                    {project.track}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>

                {/* Team */}
                <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-4">
                  <Users size={13} />
                  <span>{project.team}</span>
                </div>

                {/* Problem description */}
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{project.problem}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`text-xs px-2.5 py-1 rounded-full bg-gradient-to-r ${project.color} bg-opacity-10 text-white/80 font-medium`}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  <Button size="sm" variant="outline" className="flex-1 border-white/10 text-slate-300 hover:border-white/30 hover:text-white text-xs" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github size={13} className="mr-1.5" />
                      GitHub
                    </a>
                  </Button>
                  <Button size="sm" className={`flex-1 bg-gradient-to-r ${project.color} hover:opacity-90 text-white text-xs`} asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={13} className="mr-1.5" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center mt-12"
        >
          <p className="text-slate-500 text-sm flex items-center justify-center gap-2">
            <Trophy size={14} className="text-amber-400" />
            Want your project featured here? Register for GenAIthon 2026 and build something great.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
