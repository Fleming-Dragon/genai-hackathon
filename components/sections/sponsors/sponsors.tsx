"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Check, Target, Eye, Lightbulb, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Platinum",
    price: "₹2,00,000",
    highlight: true,
    description: "Maximum visibility & premier access",
    color: "from-violet-500 to-purple-600",
    features: [
      "Prime logo on all materials & website",
      "Keynote speaking slot",
      "5 judge positions",
      "Exclusive recruiting booth",
      "Access to all participant resumes",
      "Product demo slot (30 mins)",
      "Social media spotlight campaign",
      "Special mention in press releases",
    ],
  },
  {
    name: "Gold",
    price: "₹1,00,000",
    highlight: false,
    description: "Strong brand presence & engagement",
    color: "from-amber-500 to-yellow-600",
    features: [
      "Logo on website & event materials",
      "Speaking opportunity",
      "3 judge positions",
      "Recruiting table",
      "Branded swag in participant kits",
      "Social media mentions",
      "Access to participant data",
    ],
  },
  {
    name: "Community Partner",
    price: "₹25,000",
    highlight: false,
    description: "Grassroots visibility & community engagement",
    color: "from-emerald-500 to-green-600",
    features: [
      "Logo on event website",
      "1 judge position",
      "Mention in ceremonies",
      "Social media shoutout",
      "Branded items in kits",
    ],
  },
];

const benefits = [
  {
    icon: Target,
    title: "Talent Discovery",
    description: "Direct access to 120+ skilled AI developers and problem-solvers. Identify your next hire before they graduate.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: Eye,
    title: "Brand Visibility",
    description: "Put your brand in front of India's emerging AI talent pool. Logo placement across digital and physical touchpoints.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: Lightbulb,
    title: "Innovation Collaboration",
    description: "Challenge participants to build solutions using your APIs, datasets, or platforms. Gain fresh perspectives on your hardest problems.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Code2,
    title: "Developer Ecosystem",
    description: "Build long-term mindshare with the technical community. Early access to innovators in the AI space before the market does.",
    color: "from-emerald-500 to-green-600",
  },
];

// Sponsor placeholder logos
const sponsorGroups = [
  { label: "Title Sponsor", count: 1, size: "large" },
  { label: "Gold Sponsors", count: 3, size: "medium" },
  { label: "Community Partners", count: 5, size: "small" },
];

function SponsorPlaceholder({ size }: { size: "large" | "medium" | "small" }) {
  const sizes = {
    large: "h-20 w-56",
    medium: "h-16 w-40",
    small: "h-12 w-28",
  };
  return (
    <motion.div
      whileHover={{ scale: 1.08, filter: "brightness(1.2)" }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`${sizes[size]} glass glass-hover rounded-xl flex items-center justify-center cursor-pointer`}
    >
      <span className="text-slate-600 text-xs font-medium uppercase tracking-wider">Your Logo</span>
    </motion.div>
  );
}

export function Sponsors() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="sponsorship" ref={ref} className="section-light py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-purple-600/8 blur-[100px] rounded-full" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Partner With Us
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Sponsors & Collaborators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Join the companies investing in India&apos;s next generation of AI talent.
          </motion.p>
        </div>

        {/* Sponsor logo tiers */}
        <div className="space-y-10 mb-20">
          {sponsorGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + gi * 0.15 }}
            >
              <p className="text-center text-slate-500 text-xs font-semibold uppercase tracking-widest mb-4">{group.label}</p>
              <div className="flex flex-wrap justify-center gap-4">
                {Array.from({ length: group.count }).map((_, i) => (
                  <SponsorPlaceholder key={i} size={group.size as "large" | "medium" | "small"} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="section-divider my-16" />

        {/* Why Sponsor: Value prop */}
        <div className="text-center mb-12">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl md:text-4xl font-bold text-white mb-4"
          >
            Why Companies Sponsor GenAIthon
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            Hackathons are the most cost-effective talent discovery and brand-building investment in tech.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group glass glass-hover rounded-2xl p-5 text-center flex flex-col items-center"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${b.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <b.icon size={22} className="text-white" />
              </div>
              <h4 className="text-white font-bold mb-2">{b.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="section-divider my-16" />

        {/* Sponsorship tiers */}
        <div className="text-center mb-12">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-2xl md:text-4xl font-bold text-white mb-4"
          >
            Sponsorship Tiers
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative glass rounded-2xl overflow-hidden flex flex-col ${tier.highlight ? "ring-1 ring-purple-500/50" : ""}`}
            >
              {tier.highlight && (
                <div className="bg-gradient-to-r from-violet-500 to-purple-600 text-white text-xs font-bold text-center py-2 tracking-widest uppercase">
                  ⭐ Most Popular
                </div>
              )}
              <div className={`h-1 w-full bg-gradient-to-r ${tier.color}`} />
              <div className="p-6 flex flex-col flex-1">
                <div className={`text-2xl font-black bg-gradient-to-r ${tier.color} bg-clip-text text-transparent mb-1`}>{tier.name}</div>
                <div className="text-3xl font-black text-white mb-2">{tier.price}</div>
                <p className="text-slate-400 text-sm mb-5">{tier.description}</p>
                <ul className="space-y-2.5 flex-1 mb-6">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full bg-gradient-to-r ${tier.color} hover:opacity-90 text-white font-semibold`}
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
