"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { NeuralBackground } from "./neural-background";
import { ChevronDown, Sparkles } from "lucide-react";

// Letter-by-letter for each word with proper staggering
const wordData = [
  { word: "GenAIthon", baseDelay: 0.15 },
  { word: "2026", baseDelay: 0.72 },
];

export function Hero() {
  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "90vh" }}
    >
      {/* Neural canvas — behind everything */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <NeuralBackground />
      </div>

      {/* Radial glow behind headline */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none">
        <div className="w-[560px] h-[360px] rounded-full bg-violet-600/12 blur-[90px]" />
      </div>

      {/* Ambient orbs */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute h-[500px] w-[500px] rounded-full bg-violet-700/8 blur-[120px] -top-40 -left-40" />
        <div className="absolute h-[400px] w-[400px] rounded-full bg-cyan-700/6 blur-[100px] -bottom-20 -right-20" />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 z-[1] bg-grid opacity-25 pointer-events-none" />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 z-[2] bg-gradient-to-t from-background to-transparent pointer-events-none" />

      {/* ── Main content ── */}
      <div className="relative z-10 container px-6 mx-auto text-center flex flex-col items-center gap-7 py-24">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 text-sm font-medium backdrop-blur-sm select-none">
            <Sparkles size={13} className="text-purple-400" />
            India&apos;s Emerging Generative AI Innovation Hackathon
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </span>
        </motion.div>

        {/* Headline — always visible, animation is pure enhancement */}
        <div className="flex flex-col items-center gap-1 select-none" aria-label="GenAIthon 2026">
          {wordData.map(({ word, baseDelay }) => (
            <div key={word} className="overflow-visible flex">
              {word.split("").map((char, ci) => (
                <motion.span
                  key={`${word}-${ci}`}
                  className="inline-block hero-title animated-gradient-text"
                  initial={{ opacity: 0, y: 32, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.5,
                    delay: baseDelay + ci * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          ))}
        </div>

        {/* Subtext */}
        <motion.p
          className="text-slate-400 text-lg md:text-xl font-medium max-w-md mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05, ease: "easeOut" }}
        >
          Build AI.&nbsp;&nbsp;Solve Real Problems.&nbsp;&nbsp;Collaborate with Industry.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.25, ease: "easeOut" }}
        >
          <Link href="https://unstop.com" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-gradient-to-r from-violet-600 to-blue-600
                         hover:from-violet-500 hover:to-blue-500
                         text-white font-semibold px-8 h-11 text-sm
                         shadow-[0_0_22px_rgba(124,58,237,0.45)]
                         hover:shadow-[0_0_38px_rgba(124,58,237,0.65)]
                         hover:scale-[1.03]
                         transition-all duration-300"
            >
              Register Now
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("sponsorship")}
            className="border-white/12 text-slate-400
                       hover:border-purple-400/50 hover:text-white hover:bg-white/5
                       px-8 h-11 text-sm backdrop-blur-sm
                       transition-all duration-300"
          >
            Become a Sponsor
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          className="flex flex-col items-center gap-1.5 text-slate-600 hover:text-purple-400 transition-colors duration-300"
          aria-label="Scroll down"
          onClick={() => scrollToSection("impact")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          <span className="text-[10px] uppercase tracking-[0.22em] font-semibold">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={17} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
