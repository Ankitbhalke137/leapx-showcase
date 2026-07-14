import { useState } from "react";
import { motion } from "motion/react";
import { Github, Twitter, Globe } from "lucide-react";

interface Member {
  name: string;
  role: string;
  avatar: string;
  initials: string;
  gradient: string;
  social: { icon: React.ComponentType<{ className?: string }>; href: string; label: string };
  tags: string[];
}

const members: Member[] = [
  {
    name: "Alex Rivera",
    role: "Founder & Lead Engineer",
    avatar: "",
    initials: "AR",
    gradient: "from-violet-500 to-indigo-600",
    social: { icon: Github, href: "https://github.com", label: "GitHub" },
    tags: ["Rust", "Systems"],
  },
  {
    name: "Zara Khan",
    role: "Frontend Architect",
    avatar: "",
    initials: "ZK",
    gradient: "from-cyan-500 to-blue-600",
    social: { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    tags: ["React", "Design"],
  },
  {
    name: "Marcus Chen",
    role: "Backend Engineer",
    avatar: "",
    initials: "MC",
    gradient: "from-emerald-500 to-teal-600",
    social: { icon: Github, href: "https://github.com", label: "GitHub" },
    tags: ["Go", "Cloud"],
  },
  {
    name: "Priya Patel",
    role: "DevOps & Infrastructure",
    avatar: "",
    initials: "PP",
    gradient: "from-orange-500 to-rose-500",
    social: { icon: Globe, href: "#", label: "Website" },
    tags: ["K8s", "AWS"],
  },
  {
    name: "Jordan Lee",
    role: "Security Engineer",
    avatar: "",
    initials: "JL",
    gradient: "from-pink-500 to-violet-600",
    social: { icon: Github, href: "https://github.com", label: "GitHub" },
    tags: ["Auth", "Crypto"],
  },
  {
    name: "Sam Torres",
    role: "Full Stack Developer",
    avatar: "",
    initials: "ST",
    gradient: "from-yellow-500 to-orange-600",
    social: { icon: Github, href: "https://github.com", label: "GitHub" },
    tags: ["Node.js", "SQL"],
  },
];

function MemberCard({ member, index }: { member: Member; index: number }) {
  const [hovered, setHovered] = useState(false);
  const SocialIcon = member.social.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col items-center gap-4 p-6 rounded-2xl border overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.025)",
        borderColor: hovered ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)",
        boxShadow: hovered ? "0 16px 50px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.07)" : "0 4px 20px rgba(0,0,0,0.2)",
        transition: "all 0.35s ease",
        cursor: "default",
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.08) 0%, transparent 70%)`,
        }}
      />

      {/* Avatar */}
      <motion.div
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative"
      >
        <div
          className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center`}
          style={{
            boxShadow: hovered
              ? `0 0 35px ${member.gradient.includes("violet") ? "rgba(124,58,237,0.5)" : member.gradient.includes("cyan") ? "rgba(6,182,212,0.5)" : "rgba(16,185,129,0.5)"}`
              : "0 4px 20px rgba(0,0,0,0.4)",
            transition: "box-shadow 0.3s ease",
          }}
        >
          <span
            className="text-white select-none"
            style={{ fontSize: "1.25rem", fontWeight: 800, letterSpacing: "-0.02em" }}
          >
            {member.initials}
          </span>
        </div>
        {/* Online dot */}
        <div className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#0a0a0f]" />
      </motion.div>

      {/* Info */}
      <div className="relative z-10 flex flex-col items-center gap-1 text-center">
        <span className="text-white" style={{ fontSize: "1rem", fontWeight: 700 }}>{member.name}</span>
        <span className="text-neutral-500" style={{ fontSize: "0.8rem", fontWeight: 500 }}>{member.role}</span>
      </div>

      {/* Tags */}
      <div className="flex gap-1.5">
        {member.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-md"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.07)",
              fontSize: "0.65rem",
              fontWeight: 600,
              color: "#6b6b85",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.05em",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Social slide-up */}
      <motion.a
        href={member.social.href}
        target="_blank"
        rel="noreferrer"
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative z-10 flex items-center gap-1.5 px-4 py-2 rounded-lg border text-neutral-400 hover:text-white"
        style={{
          borderColor: "rgba(255,255,255,0.1)",
          background: "rgba(255,255,255,0.04)",
          fontSize: "0.75rem",
          fontWeight: 600,
        }}
        onClick={e => e.stopPropagation()}
      >
        <SocialIcon className="w-3.5 h-3.5" />
        {member.social.label}
      </motion.a>
    </motion.div>
  );
}

export function TeamSection() {
  return (
    <section id="team" className="py-24 px-4">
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
              background: "rgba(16,185,129,0.08)",
              borderColor: "rgba(16,185,129,0.25)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#34d399",
            }}
          >
            The Crew
          </div>
          <h2
            className="text-white"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}
          >
            Meet the{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #34d399, #06b6d4)" }}
            >
              Team
            </span>
          </h2>
          <p className="text-neutral-400 max-w-xl" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
            11+ passionate engineers building the future of open-source software development.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {members.map((member, i) => (
            <MemberCard key={member.name} member={member} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-10"
        >
          <div
            className="inline-flex items-center gap-3 px-5 py-3 rounded-xl border"
            style={{
              background: "rgba(16,185,129,0.06)",
              borderColor: "rgba(16,185,129,0.2)",
              fontSize: "0.875rem",
              color: "#6b6b85",
            }}
          >
            <div className="flex -space-x-2">
              {["from-violet-500 to-indigo-600","from-cyan-500 to-blue-600","from-emerald-500 to-teal-600"].map((g, i) => (
                <div key={i} className={`w-6 h-6 rounded-full bg-gradient-to-br ${g} border-2 border-[#0a0a0f]`} />
              ))}
            </div>
            <span>+ 5 more contributors shipping daily</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
