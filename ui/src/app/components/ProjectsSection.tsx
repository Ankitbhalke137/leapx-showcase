import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ExternalLink, Code2, Globe, Shield, Cpu, Zap } from "lucide-react";

interface Project {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  href: string;
  description: string;
  tags: string[];
  gradient: string;
  glow: string;
}

const projects: Project[] = [
  {
    icon: Globe,
    title: "LeapX Hub",
    href: "https://github.com",
    description: "The central platform for LeapX — a unified dashboard for project management, team collaboration, and open-source contribution tracking.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    gradient: "from-violet-600 to-indigo-600",
    glow: "rgba(124,58,237,0.4)",
  },
  {
    icon: Code2,
    title: "DevFlow CLI",
    href: "https://github.com",
    description: "A blazing-fast command-line toolkit that streamlines developer workflows with smart git automation, project scaffolding, and team sync.",
    tags: ["Rust", "CLI", "Git API", "WASM"],
    gradient: "from-cyan-500 to-blue-600",
    glow: "rgba(6,182,212,0.4)",
  },
  {
    icon: Shield,
    title: "AuthForge",
    href: "https://github.com",
    description: "Production-ready authentication library with zero-config setup. Supports OAuth, passkeys, magic links, and enterprise SSO out of the box.",
    tags: ["Node.js", "OAuth2", "WebAuthn", "Redis"],
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.4)",
  },
  {
    icon: Cpu,
    title: "PulseMQ",
    href: "https://github.com",
    description: "A lightweight, high-throughput message queue built for microservices. Supports pub/sub, work queues, and priority scheduling at scale.",
    tags: ["Go", "gRPC", "Kubernetes", "Prometheus"],
    gradient: "from-orange-500 to-pink-600",
    glow: "rgba(249,115,22,0.4)",
  },
];

function TiltCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -12, y: px * 12 });
  };

  const Icon = project.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transform: hovered
          ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.02)`
          : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
        transition: hovered ? "transform 0.1s ease-out" : "transform 0.4s ease-out",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
      className="relative group rounded-2xl p-6 flex flex-col gap-5 cursor-default"
      {...({} as {})}
    >
      {/* Glass background */}
      <div
        className="absolute inset-0 rounded-2xl transition-all duration-500"
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(20px)",
          border: `1px solid rgba(255,255,255,${hovered ? "0.12" : "0.06"})`,
          boxShadow: hovered
            ? `0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08), 0 0 40px ${project.glow}`
            : "0 8px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.04)",
        }}
      />

      {/* Gradient top accent */}
      <div
        className={`absolute top-0 left-6 right-6 h-px bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500 rounded-full`}
      />

      {/* Glow behind icon */}
      <div className="relative z-10 flex items-start justify-between">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
          style={{
            boxShadow: hovered ? `0 0 30px ${project.glow}` : "0 4px 15px rgba(0,0,0,0.3)",
            transition: "box-shadow 0.3s ease",
          }}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-neutral-500 hover:text-white transition-all duration-200"
          style={{
            borderColor: "rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.03)",
            fontSize: "0.75rem",
            fontWeight: 500,
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
          onClick={e => e.stopPropagation()}
        >
          <ExternalLink className="w-3 h-3" />
          View
        </a>
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        <h3
          className="text-white group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300"
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            backgroundImage: `linear-gradient(135deg, #ffffff, ${project.glow.replace("0.4", "1")})`,
          }}
        >
          {project.title}
        </h3>
        <p className="text-neutral-400 leading-relaxed" style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>
          {project.description}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-md text-neutral-400"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.07)",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              fontFamily: "var(--font-mono)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center gap-4 mb-16"
        >
          <div
            className="px-3 py-1 rounded-full border"
            style={{
              background: "rgba(124,58,237,0.08)",
              borderColor: "rgba(124,58,237,0.25)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#a78bfa",
            }}
          >
            What We Build
          </div>
          <h2
            className="text-white"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}
          >
            Our{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #a78bfa, #ec4899)" }}
            >
              Projects
            </span>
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

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-10"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border text-neutral-400 hover:text-white transition-all duration-200"
            style={{
              borderColor: "rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.03)",
              fontSize: "0.875rem",
              fontWeight: 600,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)"; e.currentTarget.style.background = "rgba(124,58,237,0.07)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
          >
            <Zap className="w-4 h-4" />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
