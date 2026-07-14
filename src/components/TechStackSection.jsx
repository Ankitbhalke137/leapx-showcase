"use client";
import { motion } from "motion/react";

const techs = [
  { name: "JavaScript", emoji: "⚡", color: "#f7df1e" },
  { name: "React", emoji: "⚛️", color: "#61dafb" },
  { name: "HTML5", emoji: "🌐", color: "#e34f26" },
  { name: "CSS3", emoji: "🎨", color: "#1572b6" },
  { name: "Next.js", emoji: "▲", color: "#ffffff" },
  { name: "Node.js", emoji: "🟩", color: "#68a063" },
  { name: "Tailwind CSS", emoji: "🎨", color: "#38bdf8" },
  { name: "PostgreSQL", emoji: "🐘", color: "#4169e1" },
  { name: "Docker", emoji: "🐳", color: "#2496ed" },
  { name: "GraphQL", emoji: "⬡", color: "#e535ab" },
  { name: "Redis", emoji: "🔴", color: "#ff4438" },
  { name: "Git", emoji: "🔀", color: "#f05032" },
  { name: "Python", emoji: "🐍", color: "#ffd343" },
  { name: "AWS", emoji: "☁️", color: "#ff9900" },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.04 } } };
const item = {
  hidden: { opacity: 0, scale: 0.6, y: 30, rotate: -5 },
  show: { opacity: 1, scale: 1, y: 0, rotate: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function TechStackSection() {
  return (
    <section id="stack" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-10"
        style={{ background: "radial-gradient(ellipse 40% 30% at 20% 50%, rgba(6,182,212,0.08) 0%, transparent 70%)" }} />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4 mb-16">
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="badge-pill"
            style={{ background: "rgba(6,182,212,0.08)", borderColor: "rgba(6,182,212,0.25)", color: "#22d3ee" }}>
            Our Arsenal
          </motion.div>
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
            Built with the{" "}
            <span className="gradient-text-glow">best tools</span>
          </h2>
          <p className="text-neutral-400 max-w-xl" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
            We leverage industry-leading technologies to craft fast, reliable, and beautiful software.
          </p>
        </motion.div>
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-wrap justify-center gap-3">
          {techs.map((tech, ti) => (
            <motion.div key={tech.name} variants={item} whileHover={{ scale: 1.15, y: -6, transition: { duration: 0.2, ease: "easeOut" } }}
              className="group relative">
              <motion.div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(ellipse at center, ${tech.color}22 0%, transparent 70%)`, filter: "blur(8px)" }} />
              <div className="relative flex items-center gap-2.5 px-5 py-3 rounded-xl border cursor-default select-none"
                style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.08)", transition: "all 0.3s ease" }}
                onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = `${tech.color}44`; el.style.background = `${tech.color}0d`; el.style.boxShadow = `0 0 20px ${tech.color}20, inset 0 1px 0 ${tech.color}15`; }}
                onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,0.08)"; el.style.background = "rgba(255,255,255,0.03)"; el.style.boxShadow = "none"; }}>
                <motion.span style={{ fontSize: "1.1rem", display: "inline-block" }}
                  whileHover={{ rotate: [0, -15, 15, -5, 0], transition: { duration: 0.5 } }}>
                  {tech.emoji}
                </motion.span>
                <span className="text-neutral-300 group-hover:text-white transition-colors" style={{ fontSize: "0.875rem", fontWeight: 600 }}>{tech.name}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
