"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Who can participate in GenAIthon 2026?",
    a: "GenAIthon is open to all undergraduate and postgraduate students across India. You must be enrolled in a recognized institution. Teams of 2–4 members are required.",
  },
  {
    q: "Does it cost anything to register?",
    a: "No, participation in GenAIthon is completely free. There is no registration fee for student teams.",
  },
  {
    q: "What tracks can I choose from?",
    a: "This year we have 6 AI domain tracks: Healthcare, Education, Smart Cities, Climate, Productivity, and Finance. You can choose any one track for your project.",
  },
  {
    q: "What should I build?",
    a: "You must build a working AI/ML solution using Generative AI techniques that addresses a real-world problem in your chosen track. Projects must demonstrate technical depth and practical impact.",
  },
  {
    q: "Do I need prior AI experience?",
    a: "No! Beginners are welcome. We'll have mentor sessions, workshops, and resources to help you get started. What matters most is curiosity and commitment to build.",
  },
  {
    q: "How are projects judged?",
    a: "Projects are evaluated on: Problem relevance, AI/Technical innovation, Solution completeness, Real-world impact potential, and Quality of presentation.",
  },
  {
    q: "What are the prizes?",
    a: "Prizes include cash awards, industry recognition, internship opportunities from sponsor companies, and the chance to showcase your project to top AI companies. Exact amounts will be announced closer to the event.",
  },
  {
    q: "Can companies sponsor GenAIthon 2026?",
    a: "Absolutely! We have three sponsorship tiers: Platinum (₹2,00,000), Gold (₹1,00,000), and Community Partner (₹25,000). Each comes with tailored benefits around talent access, brand visibility, and product exposure. Reach out via the contact section.",
  },
];

export function FAQ() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="faq" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-blue-950/5 to-background" />

      <div className="container px-4 mx-auto relative max-w-3xl">
        {/* Heading */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Got Questions?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Frequently Asked
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass rounded-xl border-0 overflow-hidden px-1"
              >
                <AccordionTrigger className="px-5 py-4 text-left text-white hover:text-purple-300 hover:no-underline font-medium text-sm md:text-base transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-4 text-slate-400 text-sm leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
