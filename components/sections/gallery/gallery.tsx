"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, Camera } from "lucide-react";

const galleryItems = [
  { caption: "Team Brainstorming", size: "large" },
  { caption: "Mentorship Session", size: "medium" },
  { caption: "Late Night Coding", size: "medium" },
  { caption: "Final Project Demo", size: "medium" },
  { caption: "Award Ceremony", size: "medium" },
  { caption: "Networking & Community", size: "small" },
  { caption: "Industry Expert Talk", size: "small" },
];

const gradients = [
  "from-purple-900 via-violet-800 to-indigo-900",
  "from-cyan-900 via-blue-800 to-indigo-900",
  "from-emerald-900 via-teal-800 to-cyan-900",
  "from-rose-900 via-pink-800 to-fuchsia-900",
  "from-amber-900 via-orange-800 to-red-900",
  "from-violet-900 via-purple-800 to-pink-900",
  "from-blue-900 via-indigo-800 to-violet-900",
];

function GalleryCard({
  item,
  index,
  inView,
}: {
  item: (typeof galleryItems)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
      style={{ aspectRatio: item.size === "large" ? "16/9" : item.size === "small" ? "4/3" : "4/3" }}
    >
      {/* Gradient placeholder (replace with next/image when real photos available) */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]}`} />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
      }} />

      {/* Camera watermark */}
      <div className="absolute top-3 right-3 opacity-30">
        <Camera size={16} className="text-white" />
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500" />

      {/* Zoom effect */}
      <div className="absolute inset-0 scale-100 group-hover:scale-110 transition-transform duration-700 bg-gradient-to-br opacity-100 ease-out"
        style={{ backgroundImage: `linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0))` }}
      />

      {/* Caption overlay on hover */}
      <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-2 group-hover:translate-y-0">
        <div className="backdrop-blur-sm bg-black/50 rounded-lg px-3 py-2 w-full">
          <p className="text-white text-sm font-medium">{item.caption}</p>
          <p className="text-slate-400 text-xs">GenAIthon 2025</p>
        </div>
      </div>

      {/* Large card play button */}
      {index === 0 && (
        <div className="absolute inset-0 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Play size={24} className="text-white ml-1" fill="white" />
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function Gallery() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="gallery" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-cyan-950/10 to-background" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            Proof of Momentum
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Glimpses of GenAIthon 2025
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 max-w-xl mx-auto"
          >
            A weekend of innovation, collaboration, and breakthroughs. Here&apos;s what happened when the best minds came together.
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {/* Featured video/image - spans 2 columns & 2 rows */}
          <div className="col-span-2 row-span-2">
            <GalleryCard item={galleryItems[0]} index={0} inView={inView} />
          </div>
          {/* Other images */}
          {galleryItems.slice(1).map((item, i) => (
            <GalleryCard key={i} item={item} index={i + 1} inView={inView} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="text-center text-slate-600 text-sm mt-8"
        >
          📸 Photos from GenAIthon 2025 will be updated here soon
        </motion.p>
      </div>
    </section>
  );
}
