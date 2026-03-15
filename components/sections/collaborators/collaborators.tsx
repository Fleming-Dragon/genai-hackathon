"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const collaborators = [
  { name: "Matoshri College of Engineering", abbr: "MCOE", color: "from-violet-600 to-purple-700", tag: "Host Institution" },
  { name: "Matoshri ACM Student Chapter", abbr: "ACM·S", color: "from-blue-600 to-cyan-700", tag: "Organizing Body" },
  { name: "ACM Chapter — Partner 1", abbr: "ACM·P", color: "from-emerald-600 to-teal-700", tag: "Partner Chapter" },
  { name: "ACM Chapter — Partner 2", abbr: "ACM·P", color: "from-amber-600 to-orange-700", tag: "Partner Chapter" },
  { name: "ACM Chapter — Partner 3", abbr: "ACM·P", color: "from-rose-600 to-pink-700", tag: "Partner Chapter" },
];

function LogoCard({ org, index, inView }: { org: typeof collaborators[0]; index: number; inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 * index, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.02, transition: { type: "spring", stiffness: 300 } }}
      className="group relative flex flex-col items-center gap-3 px-6 py-5 glass rounded-2xl cursor-default
                 hover:border-violet-500/30 transition-all duration-400"
      style={{ minWidth: "160px" }}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ boxShadow: "inset 0 0 20px rgba(139,92,246,0.12)" }} />

      {/* Logo placeholder — replace with next/image when real logos are available */}
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${org.color} flex items-center justify-center
                       shadow-lg grayscale group-hover:grayscale-0 transition-all duration-500`}>
        <span className="text-white font-black text-[11px] text-center leading-tight px-1">{org.abbr}</span>
      </div>

      {/* Name */}
      <div className="text-center">
        <p className="text-slate-400 group-hover:text-white text-[12px] font-semibold leading-tight transition-colors duration-300">
          {org.name}
        </p>
        <p className="text-slate-600 text-[10px] mt-0.5 font-medium uppercase tracking-wider">{org.tag}</p>
      </div>
    </motion.div>
  );
}

export function Collaborators() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="collaborators" ref={ref} className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-background" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

      <div className="container px-4 mx-auto relative">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center text-slate-600 text-xs font-semibold uppercase tracking-[0.2em] mb-8"
        >
          Organized & Powered By
        </motion.p>

        {/* Logo row */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          {collaborators.map((org, i) => (
            <LogoCard key={org.name} org={org} index={i} inView={inView} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center text-slate-700 text-[11px] mt-8"
        >
          Partner ACM chapter slots available — reach out to collaborate
        </motion.p>
      </div>
    </section>
  );
}
