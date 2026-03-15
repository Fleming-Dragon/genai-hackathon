"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Github, ExternalLink, Code2, Cpu, Leaf, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";

const showcaseProjects = [
  {
    title: "MediScan AI",
    team: "Team NeuroPilot",
    track: "AI for Healthcare",
    icon: HeartPulse,
    description: "AI diagnostic tool analyzing X-ray and MRI scans to detect pneumonia and tumors with 94% accuracy using vision transformers.",
    stack: ["PyTorch", "FastAPI", "React", "OpenCV"],
    github: "#",
    demo: "#",
    color: "from-rose-500 to-pink-600",
    glowColor: "rgba(244,63,94,0.25)",
  },
  {
    title: "EduPath",
    team: "Team Synapse",
    track: "AI for Education",
    icon: Code2,
    description: "Personalized AI tutor adapting curricula in real-time based on learning gaps, using RAG-powered contextual question generation.",
    stack: ["LangChain", "OpenAI", "Next.js", "Pinecone"],
    github: "#",
    demo: "#",
    color: "from-violet-500 to-purple-600",
    glowColor: "rgba(139,92,246,0.25)",
  },
  {
    title: "CarbonLens",
    team: "Team GreenMind",
    track: "AI for Climate",
    icon: Leaf,
    description: "Satellite data analyzer measuring carbon sequestration and predicting deforestation risk zones using geospatial ML models.",
    stack: ["TensorFlow", "GEE API", "Python", "Folium"],
    github: "#",
    demo: "#",
    color: "from-emerald-500 to-green-600",
    glowColor: "rgba(16,185,129,0.25)",
  },
  {
    title: "SmartRoute",
    team: "Team UrbanAI",
    track: "AI for Smart Cities",
    icon: Cpu,
    description: "Reinforcement-learning traffic management system that reduced simulated urban congestion times by 38% in controlled environments.",
    stack: ["RL / Gymnasium", "Flask", "SUMO", "Plotly"],
    github: "#",
    demo: "#",
    color: "from-cyan-500 to-blue-600",
    glowColor: "rgba(6,182,212,0.25)",
  },
];

const apiChallenges = [
  {
    sponsor: "NVIDIA",
    abbr: "NV",
    color: "from-green-600 to-emerald-700",
    challenge: "AI Vision Challenge",
    description: "Build computer vision applications using NVIDIA AI SDKs. Object detection, medical imaging, real-time video analysis.",
    prize: "₹50,000",
    tag: "LLM / Vision",
  },
  {
    sponsor: "GitHub",
    abbr: "GH",
    color: "from-gray-600 to-gray-800",
    challenge: "Developer Productivity Track",
    description: "Create AI tools that enhance software development workflows using GitHub Copilot APIs and GitHub Actions.",
    prize: "₹30,000",
    tag: "DevTools",
  },
  {
    sponsor: "Your Company",
    abbr: "YC",
    color: "from-violet-600 to-purple-700",
    challenge: "Open Challenge Slot",
    description: "Propose your own challenge track powered by your APIs, datasets, or platform. Direct developer engagement with your tech.",
    prize: "Custom",
    tag: "Sponsor Track",
  },
];

const techStack = ["Python", "PyTorch", "TensorFlow", "LangChain", "OpenAI", "React", "Next.js", "Docker", "FastAPI", "HuggingFace", "Pinecone", "AWS", "Gemini", "Node.js"];

export function InnovationShowcase() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.07 });
  const [apiRef, apiInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      {/* ── Section 1: Innovation Built at GenAIthon ── */}
      <section id="innovation" ref={ref} className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-indigo-950/8 to-background" />
        <div className="absolute inset-0 bg-grid opacity-10" />

        <div className="container px-4 mx-auto relative">
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-indigo-400 text-sm font-semibold uppercase tracking-widest mb-3"
            >
              Proof of Technical Output
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="section-title text-white mb-4"
            >
              Innovation Built at GenAIthon
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="body-text text-slate-500 max-w-2xl mx-auto"
            >
              Real problems. Real engineers. Real applications — shipped in 48 hours.
            </motion.p>
          </div>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-14">
            {showcaseProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * i + 0.2, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 260, damping: 20 } }}
                className="group relative glass rounded-2xl overflow-hidden flex flex-col"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 16px 45px ${project.glowColor}, 0 0 0 1px rgba(255,255,255,0.08)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                }}
              >
                {/* Top accent */}
                <div className={`h-1 w-full bg-gradient-to-r ${project.color}`} />

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                      <project.icon size={18} className="text-white" />
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-white/5 border border-white/8 text-slate-500">
                      {project.track}
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-base mb-0.5">{project.title}</h3>
                  <p className="text-slate-600 text-xs mb-3 font-medium">by {project.team}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                  {/* Stack tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-slate-400 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-2 mt-auto">
                    <Button size="sm" variant="outline" className="flex-1 border-white/10 text-slate-400 hover:text-white hover:border-white/25 text-[11px] h-8" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={12} className="mr-1" /> GitHub
                      </a>
                    </Button>
                    <Button size="sm" className={`flex-1 bg-gradient-to-r ${project.color} hover:opacity-90 text-white text-[11px] h-8`} asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={12} className="mr-1" /> Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tech stack marquee strip */}
          <div className="relative overflow-hidden py-4 mb-2">
            <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }} />
            <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }} />
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-3 w-max"
            >
              {[...techStack, ...techStack].map((tech, i) => (
                <span key={i} className="px-3 py-1.5 glass rounded-lg text-slate-500 text-xs font-mono font-medium whitespace-nowrap border border-white/5">
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
          <p className="text-center text-slate-700 text-[11px] mt-1">Technologies used by GenAIthon participants</p>
        </div>
      </section>

      {/* ── Section 2: Build With Industry Technologies (API Challenges) ── */}
      <section id="api-challenges" ref={apiRef} className="section-light py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-8" />

        <div className="container px-4 mx-auto relative">
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={apiInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3"
            >
              Sponsor Challenge Tracks
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={apiInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="section-title text-white mb-4"
            >
              Build With Industry Technologies
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={apiInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="body-text text-slate-500 max-w-2xl mx-auto"
            >
              Sponsors can propose dedicated challenge tracks using their APIs, datasets, or platforms.
              This turns your technology into an innovation challenge — and developers into your earliest adopters.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {apiChallenges.map((c, i) => (
              <motion.div
                key={c.challenge}
                initial={{ opacity: 0, y: 28 }}
                animate={apiInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 * i + 0.2, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, transition: { type: "spring", stiffness: 300 } }}
                className={`group relative glass glass-hover rounded-2xl overflow-hidden flex flex-col ${i === 2 ? "border border-dashed border-violet-500/30" : ""}`}
              >
                <div className={`h-1 w-full bg-gradient-to-r ${c.color}`} />
                <div className="p-6 flex flex-col flex-1">
                  {/* Sponsor logo placeholder */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center shadow-md flex-shrink-0 ${i === 2 ? "border border-dashed border-violet-500/40 bg-transparent" : ""}`}>
                      <span className="text-white font-black text-[10px]">{c.abbr}</span>
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{c.sponsor}</p>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-slate-500">
                        {c.tag}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-white font-bold text-[15px] mb-2">{c.challenge}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-5">{c.description}</p>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-600 uppercase tracking-wider">Prize Pool</p>
                      <p className="text-white font-bold text-lg">{c.prize}</p>
                    </div>
                    {i === 2 ? (
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-violet-600 to-purple-700 hover:opacity-90 text-white text-xs"
                        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                      >
                        Claim Slot →
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" className="border-white/10 text-slate-400 hover:text-white text-xs">
                        View Details
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={apiInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-center text-slate-600 text-sm mt-10"
          >
            Interested in proposing a challenge track?{" "}
            <button
              className="text-purple-400 hover:text-purple-300 underline underline-offset-2 transition-colors"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Contact the sponsorship team
            </button>
          </motion.p>
        </div>
      </section>
    </>
  );
}
