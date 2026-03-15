"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface Node {
  id: string;
  label: string;
  sublabel: string;
  desc: string;
  x: number;
  y: number;
  primary?: boolean;
}

interface Edge {
  from: string;
  to: string;
}

const nodes: Node[] = [
  {
    id: "acm",
    label: "ACM Chapter",
    sublabel: "Organizing Hub",
    desc: "The driving force behind GenAIthon — Matoshri's ACM Student Chapter coordinates events, mentors, and industry connections.",
    x: 50,
    y: 50,
    primary: true,
  },
  {
    id: "genaithon",
    label: "GenAIthon",
    sublabel: "Annual AI Hackathon",
    desc: "India's emerging Generative AI Innovation Hackathon — 48 hours, real problems, real impact.",
    x: 20,
    y: 18,
  },
  {
    id: "projectmine",
    label: "ProjectMine",
    sublabel: "Project Incubation",
    desc: "Student-led project incubation program that takes hackathon ideas and turns them into portfolio-grade products.",
    x: 80,
    y: 18,
  },
  {
    id: "workshops",
    label: "Workshops",
    sublabel: "Skill Development",
    desc: "Hands-on technical workshops covering AI/ML, web development, and cloud platforms throughout the academic year.",
    x: 13,
    y: 72,
  },
  {
    id: "research",
    label: "Research Cell",
    sublabel: "AI Publications",
    desc: "Student research initiatives producing published papers on machine learning, NLP, and generative AI applications.",
    x: 87,
    y: 72,
  },
  {
    id: "community",
    label: "Community",
    sublabel: "Industry Events",
    desc: "Monthly meetups, speaker sessions, and networking events connecting students with industry professionals.",
    x: 50,
    y: 91,
  },
];

const edges: Edge[] = [
  { from: "acm", to: "genaithon" },
  { from: "acm", to: "projectmine" },
  { from: "acm", to: "workshops" },
  { from: "acm", to: "research" },
  { from: "acm", to: "community" },
  { from: "genaithon", to: "projectmine" },
  { from: "workshops", to: "community" },
  { from: "research", to: "projectmine" },
];

const VIEWBOX = 100;
const toPercent = (v: number) => `${v}%`;

function getNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

function getConnectedIds(nodeId: string): string[] {
  return edges
    .filter((e) => e.from === nodeId || e.to === nodeId)
    .flatMap((e) => [e.from, e.to])
    .filter((id) => id !== nodeId);
}

function isEdgeConnectedTo(edge: Edge, nodeId: string | null): boolean {
  if (!nodeId) return false;
  return edge.from === nodeId || edge.to === nodeId;
}

export function Ecosystem() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<Node | null>(null);

  const connectedIds = hoveredNode ? getConnectedIds(hoveredNode) : [];

  return (
    <section id="ecosystem" ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-violet-950/8 to-background" />
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="container px-4 mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-3"
          >
            The Bigger Picture
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="section-title text-white mb-4"
          >
            The Innovation Ecosystem
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="body-text text-slate-500 max-w-xl mx-auto"
          >
            GenAIthon is part of a living ecosystem. Hover a node to explore.
          </motion.p>
        </div>

        {/* SVG + Tooltip container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-3xl mx-auto"
        >
          <svg
            viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
            className="w-full aspect-square"
            style={{ overflow: "visible" }}
          >
            <defs>
              <radialGradient id="centralGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(147,51,234,0.7)" />
                <stop offset="100%" stopColor="rgba(147,51,234,0)" />
              </radialGradient>
              <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(34,211,238,0.5)" />
                <stop offset="100%" stopColor="rgba(34,211,238,0)" />
              </radialGradient>
            </defs>

            {/* Connection lines */}
            {edges.map((edge, i) => {
              const a = getNode(edge.from);
              const b = getNode(edge.to);
              const isHighlighted = isEdgeConnectedTo(edge, hoveredNode);
              const isDimmed = hoveredNode && !isHighlighted;

              return (
                <motion.line
                  key={`${edge.from}-${edge.to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isHighlighted ? "#22d3ee" : "url(#lineGrad)"}
                  strokeWidth={isHighlighted ? 0.8 : 0.4}
                  strokeOpacity={isDimmed ? 0.08 : isHighlighted ? 0.9 : 0.4}
                  style={{ transition: "stroke-opacity 0.3s, stroke-width 0.3s" }}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 1.4, delay: 0.4 + i * 0.1, ease: "easeOut" }}
                />
              );
            })}

            {/* Gradient defs */}
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>

            {/* Nodes */}
            {nodes.map((node, i) => {
              const isHovered = hoveredNode === node.id;
              const isConnected = connectedIds.includes(node.id);
              const isDimmed = hoveredNode && !isHovered && !isConnected;
              const r = node.primary ? 6.5 : 4;

              return (
                <g
                  key={node.id}
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => { setHoveredNode(node.id); setTooltip(node); }}
                  onMouseLeave={() => { setHoveredNode(null); setTooltip(null); }}
                >
                  {/* Outer pulse ring */}
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={r + 2.5}
                    fill="none"
                    stroke={node.primary ? "#9333ea" : "#22d3ee"}
                    strokeWidth="0.5"
                    strokeOpacity={isDimmed ? 0.05 : isHovered ? 0.6 : 0.2}
                    style={{ transition: "stroke-opacity 0.3s" }}
                    animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 3.5, repeat: Infinity, delay: i * 0.5 }}
                    style={{ transformOrigin: `${node.x}% ${node.y}%` }}
                  />

                  {/* Glow circle (larger, blurred feel) */}
                  {(isHovered || node.primary) && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={r + (isHovered ? 5 : 3)}
                      fill={node.primary ? "rgba(147,51,234,0.18)" : "rgba(34,211,238,0.12)"}
                    />
                  )}

                  {/* Main node circle */}
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={r}
                    fill={node.primary ? "#4c1d95" : "#0f172a"}
                    stroke={
                      isHovered ? "#ffffff"
                        : isConnected ? "#22d3ee"
                          : node.primary ? "#9333ea"
                            : "#334155"
                    }
                    strokeWidth={node.primary ? 0.9 : 0.6}
                    opacity={isDimmed ? 0.25 : 1}
                    style={{ transition: "opacity 0.3s, stroke 0.3s" }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: isDimmed ? 0.25 : 1, scale: 1 } : {}}
                    transition={{
                      opacity: { duration: 0.3 },
                      scale: { duration: 0.5, delay: 0.4 + i * 0.1, type: "spring", stiffness: 200 },
                    }}
                  />

                  {/* Label */}
                  <motion.text
                    x={node.x}
                    y={node.y + r + 3.5}
                    textAnchor="middle"
                    fontSize={node.primary ? "3.8" : "3.2"}
                    fontWeight={node.primary ? "700" : "600"}
                    fill={isHovered ? "#ffffff" : node.primary ? "#c4b5fd" : "#94a3b8"}
                    opacity={isDimmed ? 0.2 : 1}
                    style={{ transition: "opacity 0.3s, fill 0.3s", userSelect: "none" }}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: isDimmed ? 0.2 : 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  >
                    {node.label}
                  </motion.text>
                  <motion.text
                    x={node.x}
                    y={node.y + r + 7}
                    textAnchor="middle"
                    fontSize="2.6"
                    fill="#475569"
                    opacity={isDimmed ? 0.1 : 0.9}
                    style={{ transition: "opacity 0.3s", userSelect: "none" }}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: isDimmed ? 0.1 : 0.9 } : {}}
                    transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                  >
                    {node.sublabel}
                  </motion.text>
                </g>
              );
            })}
          </svg>

          {/* Hover tooltip */}
          <AnimatePresence>
            {tooltip && (
              <motion.div
                key={tooltip.id}
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="absolute left-1/2 -translate-x-1/2 -bottom-6 w-80 glass rounded-xl p-4 shadow-xl border border-violet-500/20 pointer-events-none"
              >
                <p className="text-violet-400 text-xs font-semibold uppercase tracking-wider mb-1">
                  {tooltip.sublabel}
                </p>
                <p className="text-white font-bold text-sm mb-1.5">{tooltip.label}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{tooltip.desc}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Spacer for tooltip */}
        <div className="h-24" />
      </div>
    </section>
  );
}
