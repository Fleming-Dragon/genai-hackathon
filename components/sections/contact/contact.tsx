"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, ExternalLink, Users, Building2 } from "lucide-react";
import Link from "next/link";

export function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="contact" ref={ref} className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-950/10 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Let&apos;s Connect
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Ready to Be Part of <span className="animated-gradient-text">GenAIthon?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Whether you&apos;re a student ready to build, or a company looking to invest in AI talent — we&apos;d love to have you.
          </motion.p>
        </div>

        {/* CTA cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          {[
            {
              icon: Users,
              title: "Register Now",
              description: "Join 120+ participants building AI solutions that matter.",
              action: "Apply on Unstop",
              href: "https://unstop.com",
              color: "from-purple-600 to-violet-700",
              external: true,
            },
            {
              icon: Building2,
              title: "Become a Sponsor",
              description: "Invest in India's AI talent pipeline. Multiple tiers available.",
              action: "View Sponsorship",
              href: "#sponsorship",
              color: "from-cyan-600 to-blue-700",
              external: false,
            },
            {
              icon: Mail,
              title: "Partner With Us",
              description: "Mentors, speakers, collaborators — let's build this together.",
              action: "Send Us a Mail",
              href: "mailto:acm@matoshri.edu.in",
              color: "from-emerald-600 to-green-700",
              external: true,
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group glass glass-hover rounded-2xl p-6 flex flex-col items-center text-center"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <card.icon size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{card.description}</p>
              {card.external ? (
                <Link href={card.href} target="_blank" rel="noopener noreferrer" className="w-full">
                  <Button className={`w-full bg-gradient-to-r ${card.color} hover:opacity-90 text-white text-sm font-semibold`}>
                    {card.action}
                    <ExternalLink size={13} className="ml-2" />
                  </Button>
                </Link>
              ) : (
                <Button
                  className={`w-full bg-gradient-to-r ${card.color} hover:opacity-90 text-white text-sm font-semibold`}
                  onClick={() => document.getElementById("sponsorship")?.scrollIntoView({ behavior: "smooth" })}
                >
                  {card.action}
                </Button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Contact details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 text-slate-500 text-sm"
        >
          <div className="flex items-center gap-2">
            <Mail size={15} className="text-purple-400" />
            <span>acm@matoshri.edu.in</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={15} className="text-cyan-400" />
            <span>Nashik, Maharashtra, India</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
