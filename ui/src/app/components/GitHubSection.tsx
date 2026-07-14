import { motion } from "motion/react";
import { Github, Mail, ExternalLink, GitCommit, Star, GitFork, Activity } from "lucide-react";

function ContributionGraph() {
  const weeks = 52;
  const days = 7;

  const generateData = () => {
    const data: number[][] = [];
    for (let w = 0; w < weeks; w++) {
      const week: number[] = [];
      for (let d = 0; d < days; d++) {
        const rand = Math.random();
        if (rand < 0.35) week.push(0);
        else if (rand < 0.55) week.push(1);
        else if (rand < 0.75) week.push(2);
        else if (rand < 0.9) week.push(3);
        else week.push(4);
      }
      data.push(week);
    }
    return data;
  };

  const data = generateData();

  const levels = [
    "rgba(255,255,255,0.05)",
    "rgba(124,58,237,0.3)",
    "rgba(124,58,237,0.55)",
    "rgba(124,58,237,0.8)",
    "#7c3aed",
  ];

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[600px]">
        <div className="flex gap-0.5 mb-1 ml-8">
          {months.map((m, i) => (
            <div
              key={m}
              className="text-neutral-600"
              style={{
                fontSize: "0.65rem",
                width: `${Math.round(weeks / months.length) * 11}px`,
                flexShrink: 0,
                fontFamily: "var(--font-mono)",
              }}
            >
              {m}
            </div>
          ))}
        </div>
        <div className="flex gap-1">
          <div className="flex flex-col gap-0.5 mr-1" style={{ marginTop: "2px" }}>
            {["Mon","","Wed","","Fri","","Sun"].map((d) => (
              <div
                key={d}
                className="text-neutral-600"
                style={{ fontSize: "0.6rem", height: "10px", lineHeight: "10px", fontFamily: "var(--font-mono)" }}
              >
                {d}
              </div>
            ))}
          </div>
          <div className="flex gap-0.5">
            {data.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-0.5">
                {week.map((val, di) => (
                  <motion.div
                    key={di}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.2, delay: (wi * 7 + di) * 0.002 }}
                    whileHover={{ scale: 1.5 }}
                    className="w-2.5 h-2.5 rounded-sm cursor-default"
                    style={{ background: levels[val] }}
                    title={`${val} contributions`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3 justify-end">
          <span className="text-neutral-600" style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)" }}>Less</span>
          {levels.map((l, i) => (
            <div key={i} className="w-2.5 h-2.5 rounded-sm" style={{ background: l }} />
          ))}
          <span className="text-neutral-600" style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)" }}>More</span>
        </div>
      </div>
    </div>
  );
}

const stats = [
  { icon: Star, label: "GitHub Stars", value: "1.2k", color: "#f59e0b" },
  { icon: GitFork, label: "Forks", value: "340", color: "#06b6d4" },
  { icon: GitCommit, label: "Commits", value: "8.4k", color: "#a78bfa" },
  { icon: Activity, label: "Active PRs", value: "24", color: "#34d399" },
];

export function GitHubSection() {
  return (
    <>
      {/* GitHub Activity */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center gap-4 mb-12"
          >
            <div
              className="px-3 py-1 rounded-full border"
              style={{
                background: "rgba(245,158,11,0.08)",
                borderColor: "rgba(245,158,11,0.25)",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#fbbf24",
              }}
            >
              Open Source
            </div>
            <h2
              className="text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}
            >
              We ship{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #fbbf24, #f59e0b)" }}
              >
                every day
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl p-6 border"
            style={{
              background: "rgba(255,255,255,0.025)",
              borderColor: "rgba(255,255,255,0.07)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Stats row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map(({ icon: Icon, label, value, color }) => (
                <div
                  key={label}
                  className="flex flex-col gap-2 p-4 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" style={{ color }} />
                    <span className="text-neutral-500" style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)" }}>{label}</span>
                  </div>
                  <span className="text-white" style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em" }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Contribution graph */}
            <ContributionGraph />

            <div className="flex justify-center mt-8">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.background = "linear-gradient(135deg, #22223a 0%, #1a2040 100%)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.background = "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)"; }}
              >
                <Github className="w-4 h-4" />
                View Organization on GitHub
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer / Get in Touch */}
      <footer id="contact" className="py-24 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(124,58,237,0.12) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto flex flex-col items-center text-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <div
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center"
              style={{ boxShadow: "0 0 40px rgba(124,58,237,0.4)" }}
            >
              <Mail className="w-7 h-7 text-white" />
            </div>
            <h2
              className="text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}
            >
              Get in{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(135deg, #a78bfa, #06b6d4)" }}
              >
                Touch
              </span>
            </h2>
            <p className="text-neutral-400 max-w-lg" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
              Have an idea? Want to contribute? Or just want to say hi?
              We'd love to hear from you — drop us a line.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
                boxShadow: "0 0 30px rgba(124,58,237,0.35)",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 0 50px rgba(124,58,237,0.55)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 0 30px rgba(124,58,237,0.35)"; }}
            >
              <Github className="w-4 h-4" />
              GitHub Organization
            </a>
            <a
              href="mailto:hello@leapx.dev"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-neutral-300 hover:text-white transition-all duration-300 border"
              style={{
                borderColor: "rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
                fontSize: "0.9rem",
                fontWeight: 600,
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(6,182,212,0.4)"; e.currentTarget.style.background = "rgba(6,182,212,0.06)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
            >
              <Mail className="w-4 h-4" />
              Email Us
            </a>
          </motion.div>

          {/* Divider */}
          <div className="w-full h-px" style={{ background: "rgba(255,255,255,0.05)" }} />

          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <span className="text-white" style={{ fontSize: "0.6rem", fontWeight: 800 }}>LX</span>
              </div>
              <span className="text-white" style={{ fontSize: "0.875rem", fontWeight: 700 }}>LeapX</span>
            </div>
            <p className="text-neutral-600" style={{ fontSize: "0.8rem" }}>
              © 2025 LeapX. Open source. Built with ❤️ by developers, for developers.
            </p>
            <div className="flex items-center gap-4">
              {["GitHub", "Twitter", "Discord"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-neutral-600 hover:text-neutral-300 transition-colors"
                  style={{ fontSize: "0.8rem" }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
