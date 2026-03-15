"use client";

import Link from "next/link";
import { Github, Twitter, Instagram, Linkedin, Mail } from "lucide-react";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Tracks", id: "tracks" },
  { label: "Timeline", id: "timeline" },
  { label: "Projects", id: "projects" },
  { label: "Sponsors", id: "sponsorship" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Mail, href: "mailto:acm@matoshri.edu.in", label: "Email" },
];

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-background" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-purple-600/10 blur-[80px] rounded-full" />

      <div className="container px-4 mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black animated-gradient-text mb-3">GenAIthon 2026</div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              India&apos;s Emerging Generative AI Innovation Hackathon. Organized by ACM Student Chapters at Matoshri College of Engineering, Nashik.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-500 hover:text-purple-400 hover:border-purple-500/40 transition-all duration-300"
                >
                  <s.icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-slate-500 hover:text-purple-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Get In Touch</h4>
            <div className="space-y-3 text-sm text-slate-500">
              <p>📧 acm@matoshri.edu.in</p>
              <p>📍 Matoshri College of Engineering</p>
              <p>📍 Nashik, Maharashtra 422105</p>
            </div>
            <div className="mt-5">
              <Link
                href="https://unstop.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Register Now →
              </Link>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-600 text-xs">
          <p>© 2026 GenAIthon. Organized by ACM Student Chapters, Nashik.</p>
          <p className="text-slate-700">
            Powered by{" "}
            <span className="text-purple-500 font-semibold">ACM Student Chapter</span>
            {" "}· Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
