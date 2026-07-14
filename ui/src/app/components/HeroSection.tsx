import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, Github, ExternalLink, Users, FolderOpen, Heart } from "lucide-react";

const stats = [
  { icon: FolderOpen, value: "4+", label: "Projects", color: "from-violet-500 to-indigo-500" },
  { icon: Users, value: "11+", label: "Members", color: "from-cyan-500 to-blue-500" },
  { icon: Heart, value: "100%", label: "Open Source", color: "from-pink-500 to-rose-500" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection({ onEasterEgg }: { onEasterEgg: () => void }) {
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4" style={{ paddingTop: "6rem", paddingBottom: "6rem" }}>
      {/* Animated background mesh */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,58,237,0.18) 0%, transparent 60%),
              radial-gradient(ellipse 50% 40% at 80% 60%, rgba(79,70,229,0.12) 0%, transparent 50%),
              radial-gradient(ellipse 40% 30% at 10% 70%, rgba(6,182,212,0.08) 0%, transparent 50%)
            `,
          }}
        />
        {/* Animated orbs */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-8">
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          onClick={handleLogoClick}
          className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-full border select-none"
          style={{
            background: "rgba(124,58,237,0.1)",
            borderColor: "rgba(124,58,237,0.3)",
            boxShadow: "0 0 20px rgba(124,58,237,0.15), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          <span style={{ fontSize: "0.875rem" }}>🚀</span>
          <span className="text-violet-300" style={{ fontSize: "0.8rem", fontWeight: 500, letterSpacing: "0.02em" }}>
            Handcrafted for Developers
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
        </motion.div>

        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="flex flex-col items-center gap-3"
        >
          <h1
            className="bg-clip-text text-transparent leading-none tracking-tight"
            style={{
              backgroundImage: "linear-gradient(135deg, #ffffff 0%, #e4d9ff 40%, #7c3aed 70%, #06b6d4 100%)",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
            }}
          >
            Welcome to LeapX
          </h1>
          <p
            className="text-neutral-400 max-w-2xl"
            style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", lineHeight: 1.7, fontWeight: 400 }}
          >
            A collaborative hub where developers build the future — together.
            Open-source projects, vibrant community, and a shared passion for shipping great software.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
              boxShadow: "0 0 30px rgba(124,58,237,0.4), 0 4px 15px rgba(0,0,0,0.3)",
              fontSize: "0.9rem",
              fontWeight: 600,
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 50px rgba(124,58,237,0.6), 0 4px 20px rgba(0,0,0,0.3)")}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 30px rgba(124,58,237,0.4), 0 4px 15px rgba(0,0,0,0.3)")}
          >
            Explore Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-neutral-300 hover:text-white transition-all duration-300 border"
            style={{
              borderColor: "rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.04)",
              fontSize: "0.9rem",
              fontWeight: 600,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(124,58,237,0.5)";
              e.currentTarget.style.background = "rgba(124,58,237,0.08)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
            }}
          >
            <Github className="w-4 h-4" />
            GitHub Org
          </a>
          <a
            href="#team"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-neutral-400 hover:text-white transition-all duration-300 border"
            style={{
              borderColor: "rgba(255,255,255,0.07)",
              background: "transparent",
              fontSize: "0.9rem",
              fontWeight: 600,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(6,182,212,0.4)";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
              e.currentTarget.style.color = "";
            }}
          >
            <ExternalLink className="w-4 h-4" />
            Meet the Team
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="grid grid-cols-3 gap-4 w-full max-w-lg mt-4"
        >
          {stats.map(({ icon: Icon, value, label, color }) => (
            <motion.div
              key={label}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl border"
              style={{
                background: "rgba(255,255,255,0.03)",
                borderColor: "rgba(255,255,255,0.07)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center`}
                style={{ boxShadow: "0 4px 15px rgba(0,0,0,0.3)" }}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-white" style={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1 }}>{value}</div>
              <div className="text-neutral-500" style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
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
