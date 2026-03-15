"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Tracks", id: "tracks" },
  { name: "Timeline", id: "timeline" },
  { name: "Projects", id: "projects" },
  { name: "Sponsors", id: "sponsorship" },
  { name: "Contact", id: "contact" },
];

const pastEvents = [
  { name: "GenAIthon 2025", href: "#", desc: "Our flagship event" },
  { name: "Project Gallery", href: "#gallery", desc: "2025 project showcase" },
  { name: "Winning Projects", href: "#projects", desc: "Award-winning builds" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [pastOpen, setPastOpen] = useState(false);
  const pastRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    setPastOpen(false);
    if (id.startsWith("#")) {
      const el = document.getElementById(id.slice(1));
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (pastRef.current && !pastRef.current.contains(e.target as Node)) {
        setPastOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = ["home", "impact", "why", "about", "gallery", "tracks", "timeline", "projects", "sponsorship", "ecosystem", "faq", "contact"];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom >= 80) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_1px_0_rgba(255,255,255,0.04)]"
          : "bg-transparent"
      )}
    >
      <div className="container flex items-center justify-between h-16 px-4 mx-auto">
        {/* Brand */}
        <Link href="/" className="flex items-center">
          <span className="text-lg font-black animated-gradient-text tracking-tight">
            GenAIthon 2026
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-[13.5px] font-medium transition-all duration-200",
                activeSection === link.id
                  ? "text-white bg-white/8"
                  : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
              )}
            >
              {link.name}
            </button>
          ))}

          {/* Past Events dropdown */}
          <div className="relative" ref={pastRef}>
            <button
              onClick={() => setPastOpen((p) => !p)}
              className={cn(
                "flex items-center gap-1 px-3 py-1.5 rounded-lg text-[13.5px] font-medium transition-all duration-200",
                pastOpen ? "text-white bg-white/8" : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
              )}
            >
              Past Events
              <ChevronDown
                size={13}
                className={cn("transition-transform duration-200", pastOpen && "rotate-180")}
              />
            </button>

            <AnimatePresence>
              {pastOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute right-0 top-full mt-2 w-52 glass rounded-xl shadow-xl overflow-hidden border border-white/10"
                >
                  {pastEvents.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => scrollToSection(item.href)}
                      className="w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-white/5 transition-colors group"
                    >
                      <div>
                        <div className="text-[13px] font-medium text-slate-300 group-hover:text-white transition-colors">
                          {item.name}
                        </div>
                        <div className="text-[11px] text-slate-600 mt-0.5">{item.desc}</div>
                      </div>
                      <ExternalLink size={11} className="text-slate-600 group-hover:text-purple-400 transition-colors mt-1 ml-auto flex-shrink-0" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link href="https://unstop.com" target="_blank" rel="noopener noreferrer">
            <Button className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold px-5 h-8 text-[13px] shadow-[0_0_16px_rgba(124,58,237,0.35)] hover:shadow-[0_0_24px_rgba(124,58,237,0.55)] hover:scale-[1.03] transition-all duration-300">
              Register Now
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          onClick={() => setIsOpen((p) => !p)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-t border-white/[0.06] overflow-hidden"
          >
            <div className="container px-4 py-3 flex flex-col gap-0.5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={cn(
                    "px-4 py-2.5 rounded-xl text-[13.5px] font-medium text-left transition-all",
                    activeSection === link.id
                      ? "text-white bg-white/8"
                      : "text-slate-500 hover:text-slate-300 hover:bg-white/5"
                  )}
                >
                  {link.name}
                </button>
              ))}

              <div className="mt-1 pt-1 border-t border-white/[0.06]">
                <p className="text-[11px] text-slate-600 uppercase tracking-wider px-4 py-2">Past Events</p>
                {pastEvents.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="w-full px-4 py-2.5 rounded-xl text-[13.5px] font-medium text-left text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all flex items-center justify-between"
                  >
                    {item.name}
                    <ExternalLink size={11} className="text-slate-700" />
                  </button>
                ))}
              </div>

              <div className="pt-2">
                <Link href="https://unstop.com" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold text-sm h-9">
                    Register Now
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
