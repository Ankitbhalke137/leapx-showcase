import { motion } from "motion/react";

const techs = [
  { name: "React", emoji: "⚛️", color: "#61dafb" },
  { name: "TypeScript", emoji: "🔷", color: "#3178c6" },
  { name: "Next.js", emoji: "▲", color: "#ffffff" },
  { name: "Node.js", emoji: "🟩", color: "#68a063" },
  { name: "Tailwind CSS", emoji: "🎨", color: "#38bdf8" },
  { name: "PostgreSQL", emoji: "🐘", color: "#4169e1" },
  { name: "Docker", emoji: "🐳", color: "#2496ed" },
  { name: "GraphQL", emoji: "⬡", color: "#e535ab" },
  { name: "Redis", emoji: "🔴", color: "#ff4438" },
  { name: "Prisma", emoji: "◆", color: "#5a67d8" },
  { name: "Rust", emoji: "🦀", color: "#f74c00" },
  { name: "Go", emoji: "🐹", color: "#00add8" },
  { name: "Python", emoji: "🐍", color: "#ffd343" },
  { name: "AWS", emoji: "☁️", color: "#ff9900" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export function TechStackSection() {
  return (
    <section id="stack" className="py-24 px-4">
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
              background: "rgba(6,182,212,0.08)",
              borderColor: "rgba(6,182,212,0.25)",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#06b6d4",
            }}
          >
            Our Arsenal
          </div>
          <h2
            className="text-white"
            style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}
          >
            Built with the{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}
            >
              best tools
            </span>
          </h2>
          <p className="text-neutral-400 max-w-xl" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
            We leverage industry-leading technologies to craft fast, reliable, and beautiful software.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {techs.map((tech) => (
            <motion.div
              key={tech.name}
              variants={item}
              whileHover={{
                scale: 1.1,
                y: -4,
                transition: { duration: 0.2, ease: "easeOut" },
              }}
              className="group relative"
            >
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(ellipse at center, ${tech.color}22 0%, transparent 70%)`,
                  filter: "blur(8px)",
                }}
              />
              <div
                className="relative flex items-center gap-2.5 px-5 py-3 rounded-xl border cursor-default select-none transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  borderColor: "rgba(255,255,255,0.08)",
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget;
                  el.style.borderColor = `${tech.color}44`;
                  el.style.background = `${tech.color}0d`;
                  el.style.boxShadow = `0 0 20px ${tech.color}20, inset 0 1px 0 ${tech.color}15`;
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.08)";
                  el.style.background = "rgba(255,255,255,0.03)";
                  el.style.boxShadow = "none";
                }}
              >
                <span style={{ fontSize: "1.1rem" }}>{tech.emoji}</span>
                <span className="text-neutral-300 group-hover:text-white transition-colors" style={{ fontSize: "0.875rem", fontWeight: 600 }}>
                  {tech.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
