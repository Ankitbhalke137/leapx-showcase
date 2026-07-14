"use client";
import { useState, useRef } from "react";
import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";
import { members } from "@/data/members";

function MemberCard({ member, index }) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el || !hovered) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 8 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col items-center gap-4 p-6 rounded-2xl border overflow-hidden cursor-default"
      style={{
        transform: hovered ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` : "none",
        background: hovered ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.025)",
        borderColor: hovered ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)",
        boxShadow: hovered
          ? "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)"
          : "0 4px 20px rgba(0,0,0,0.2)",
        transition: hovered ? "transform 0.1s ease-out, background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease" : "all 0.4s ease",
      }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.1) 0%, transparent 70%)` }} />

      <motion.div
        animate={{ scale: hovered ? 1.1 : 1, rotate: hovered ? [0, -3, 3, 0] : 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative"
      >
        {imgError ? (
          <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center`}
            style={{ boxShadow: hovered ? "0 0 35px rgba(124,58,237,0.5)" : "0 4px 20px rgba(0,0,0,0.4)" }}>
            <span className="text-white select-none" style={{ fontSize: "1.25rem", fontWeight: 800 }}>
              {member.initials}
            </span>
          </div>
        ) : (
          <img
            src={member.avatar}
            alt={member.name}
            onError={() => setImgError(true)}
            className="w-20 h-20 rounded-full object-cover border-2 border-transparent"
            style={{
              boxShadow: hovered ? "0 0 35px rgba(124,58,237,0.5)" : "0 4px 20px rgba(0,0,0,0.4)",
              borderColor: hovered ? "rgba(124,58,237,0.6)" : "rgba(255,255,255,0.1)",
              transition: "border-color 0.3s ease",
            }}
          />
        )}
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0a0a0f]"
        />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center gap-1 text-center">
        <motion.span
          className="text-white" style={{ fontSize: "1rem", fontWeight: 700 }}
          animate={hovered ? { color: "#c4b5fd" } : { color: "#ffffff" }}
        >
          {member.name}
        </motion.span>
        <span className="text-neutral-500" style={{ fontSize: "0.8rem", fontWeight: 500 }}>{member.role}</span>
      </div>

      {member.tags && (
        <div className="flex gap-1.5">
          {member.tags.map((tag, ti) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, x: -5 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 + ti * 0.03 }}
              className="px-2 py-0.5 rounded-md"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)", fontSize: "0.65rem", fontWeight: 600, color: "#6b6b85", fontFamily: "var(--font-mono)", letterSpacing: "0.05em" }}>
              {tag}
            </motion.span>
          ))}
        </div>
      )}

      <motion.a
        href={member.social.href}
        target="_blank"
        rel="noreferrer"
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10, scale: hovered ? 1 : 0.9 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative z-10 flex items-center gap-1.5 px-4 py-2 rounded-lg border text-neutral-400 hover:text-white"
        style={{ borderColor: "rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.04)", fontSize: "0.75rem", fontWeight: 600 }}
        onClick={e => e.stopPropagation()}>
        <Github className="w-3.5 h-3.5" /> {member.social.label}
      </motion.a>
    </motion.div>
  );
}

export function TeamSection() {
  return (
    <section id="team" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-30"
        style={{ background: "radial-gradient(ellipse 60% 30% at 50% 0%, rgba(124,58,237,0.08) 0%, transparent 70%)" }} />
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="badge-pill"
            style={{ background: "rgba(52,211,153,0.08)", borderColor: "rgba(52,211,153,0.25)", color: "#34d399" }}>
            The Crew
          </motion.div>
          <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
            Meet the{" "}
            <span className="gradient-text-emerald">Team</span>
          </h2>
          <p className="text-neutral-400 max-w-xl" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
            11 passionate engineers building the future of open-source software development.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {members.map((member, i) => (
            <MemberCard key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
