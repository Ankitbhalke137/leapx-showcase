"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Zap, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

function TiltCard({ project, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [mouseInside, setMouseInside] = useState(false);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -15, y: px * 15 });
  };

  const Icon = project.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50, rotateX: 5 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transform: hovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.03)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
        transition: hovered ? "transform 0.08s ease-out" : "transform 0.5s ease-out",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => { setHovered(true); setMouseInside(true); }}
      onMouseLeave={() => { setHovered(false); setMouseInside(false); setTilt({ x: 0, y: 0 }); }}
      className="relative group rounded-2xl p-6 flex flex-col gap-5 cursor-default"
    >
      <motion.div className="absolute inset-0 rounded-2xl"
        animate={{
          background: hovered ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.03)",
          borderColor: hovered ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.06)",
        }}
        transition={{ duration: 0.3 }}
        style={{ backdropFilter: "blur(20px)", border: "1px solid", boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 40px ${project.glow}` : "0 8px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)" }}
      />

      <motion.div className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${project.gradient}`}
        animate={{ opacity: hovered ? 0.8 : 0 }}
        transition={{ duration: 0.4 }}
      />

      <div className="relative z-10 flex items-start justify-between">
        <motion.div
          animate={{ rotate: hovered ? [0, -8, 8, -4, 0] : 0, scale: hovered ? 1.1 : 1 }}
          transition={{ duration: 0.4 }}
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
          style={{ boxShadow: hovered ? `0 0 30px ${project.glow}` : "0 4px 15px rgba(0,0,0,0.3)" }}
        >
          <Icon className="w-6 h-6 text-white" />
        </motion.div>
        <motion.a href={project.href} target="_blank" rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-neutral-500 hover:text-white transition-all duration-200"
          style={{ borderColor: hovered ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)", fontSize: "0.75rem", fontWeight: 500 }}
          onClick={e => e.stopPropagation()}>
          <ExternalLink className="w-3 h-3" /> View
        </motion.a>
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        <h3 className="text-white" style={{ fontSize: "1.1rem", fontWeight: 700 }}>
          {project.title}
        </h3>
        <motion.p className="text-neutral-400 leading-relaxed" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}
          animate={{ color: hovered ? "#c4b5fd" : "#a3a3a3" }}
          transition={{ duration: 0.3 }}>
          {project.description}
        </motion.p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag, ti) => (
          <motion.span key={tag}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 + ti * 0.05 }}
            whileHover={{ scale: 1.05, backgroundColor: `${project.glow.replace("0.4", "0.15")}` }}
            className="px-2.5 py-1 rounded-md text-neutral-400"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.04em", fontFamily: "var(--font-mono)" }}>
            {tag}
          </motion.span>
        ))}
      </div>

      {/* Bottom-right arrow on hover */}
      <motion.div className="absolute bottom-4 right-4 z-10"
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 10, y: hovered ? 0 : -10 }}
        transition={{ duration: 0.2 }}>
        <ArrowUpRight className="w-5 h-5 text-violet-400" />
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-20"
        style={{ background: "radial-gradient(ellipse 50% 40% at 80% 50%, rgba(79,70,229,0.06) 0%, transparent 70%)" }} />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4 mb-16">
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="badge-pill"
            style={{ background: "rgba(139,92,246,0.08)", borderColor: "rgba(139,92,246,0.25)", color: "#c4b5fd" }}>
            What We Build
          </motion.div>
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
            Our{" "}
            <span className="gradient-text-pink">Projects</span>
          </h2>
          <p className="text-neutral-400 max-w-xl" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
            From developer tools to infrastructure libraries — all open-source, all community-driven.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <TiltCard key={project.title} project={project} index={i} />
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
          className="flex justify-center mt-10">
          <motion.a href="https://github.com/LeapX-Pune" target="_blank" rel="noreferrer"
            whileHover={{ scale: 1.05, borderColor: "rgba(124,58,237,0.4)", background: "rgba(124,58,237,0.07)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border text-neutral-400 hover:text-white transition-all duration-200"
            style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", fontSize: "0.875rem", fontWeight: 600 }}>
            <Zap className="w-4 h-4" /> View All Projects on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
