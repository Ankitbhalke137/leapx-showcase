"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Github, ExternalLink, Users, FolderOpen, Heart } from "lucide-react";

const stats = [
  { icon: FolderOpen, value: "4+", label: "Projects", color: "from-violet-500 to-indigo-500" },
  { icon: Users, value: "11+", label: "Members", color: "from-cyan-500 to-blue-500" },
  { icon: Heart, value: "100%", label: "Open Source", color: "from-pink-500 to-rose-500" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Particles() {
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    const arr = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(arr);
  }, []);
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-violet-400/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export function HeroSection({ onEasterEgg }) {
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef(null);
  const sectionRef = useRef(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 150]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e) => {
      setMousePos({ x: (e.clientX / window.innerWidth - 0.5) * 20, y: (e.clientY / window.innerHeight - 0.5) * 20 });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const handleLogoClick = () => {
    clickCountRef.current += 1;
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    clickTimerRef.current = setTimeout(() => { clickCountRef.current = 0; }, 600);
    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      onEasterEgg();
    }
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
      style={{ paddingTop: "6rem", paddingBottom: "6rem" }}>
      <Particles />

      {/* Parallax background mesh */}
      <motion.div className="absolute inset-0 pointer-events-none select-none" style={{ y: bgY }}>
        <div className="absolute inset-0" style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,58,237,0.18) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 60%, rgba(79,70,229,0.12) 0%, transparent 50%),
            radial-gradient(ellipse 40% 30% at 10% 70%, rgba(6,182,212,0.08) 0%, transparent 50%)
          `,
        }} />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ x: mousePos.x * 2, y: mousePos.y * 2 }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        >
          <div className="w-full h-full rounded-full" style={{ background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          style={{ x: mousePos.x * -1.5, y: mousePos.y * -1.5 }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        >
          <div className="w-full h-full rounded-full" style={{ background: "radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)", filter: "blur(60px)" }} />
        </motion.div>
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-8">
        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={0}
          onClick={handleLogoClick}
          whileHover={{ scale: 1.05 }}
          className="cursor-pointer badge-pill select-none"
          style={{
            background: "rgba(139,92,246,0.1)",
            borderColor: "rgba(139,92,246,0.3)",
            boxShadow: "0 0 20px rgba(139,92,246,0.15), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          <motion.span
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ fontSize: "0.875rem" }}
          >
            🚀
          </motion.span>
          <span className="text-violet-300" style={{ fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.02em" }}>
            Handcrafted for Developers
          </span>
          <motion.div
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-violet-400"
          />
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1} className="flex flex-col items-center gap-3">
          <motion.h1
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="bg-clip-text text-transparent leading-none tracking-tight bg-[length:200%_200%]"
            style={{
              backgroundImage: "linear-gradient(135deg, #ffffff 0%, #c4b5fd 20%, #7c3aed 45%, #06b6d4 70%, #22d3ee 85%, #ffffff 100%)",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
            }}
          >
            Welcome to LeapX
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-neutral-400 max-w-2xl"
            style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", lineHeight: 1.7, fontWeight: 400 }}
          >
            A collaborative hub where developers build the future — together.
            Open-source projects, vibrant community, and a shared passion for shipping great software.
          </motion.p>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2}
          className="flex flex-wrap items-center justify-center gap-3">
          <motion.a href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary group">
            Explore Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a href="https://github.com/LeapX-Pune" target="_blank" rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-secondary">
            <Github className="w-4 h-4" /> GitHub Org
          </motion.a>
          <motion.a href="#team"
            whileHover={{ scale: 1.05, borderColor: "rgba(6,182,212,0.4)", color: "#ffffff" }}
            whileTap={{ scale: 0.97 }}
            className="btn-secondary">
            <ExternalLink className="w-4 h-4" /> Meet the Team
          </motion.a>
        </motion.div>

        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
          className="grid grid-cols-3 gap-4 w-full max-w-lg mt-4">
          {stats.map(({ icon: Icon, value, label, color }, si) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + si * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl border"
              style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.07)", backdropFilter: "blur(10px)" }}>
              <motion.div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: si * 0.3 }}
                style={{ boxShadow: "0 4px 15px rgba(0,0,0,0.3)" }}>
                <Icon className="w-5 h-5 text-white" />
              </motion.div>
              <motion.div className="text-white" style={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 100, delay: 1 + si * 0.1 }}>
                {value}
              </motion.div>
              <div className="text-neutral-500" style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                {label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-1.5 rounded-full bg-violet-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
