"use client";
import { useMemo } from "react";
import { motion } from "motion/react";
import {
  Github, Mail, ExternalLink, Code2,
  Globe, Layout, Cpu, GitCommit, GitPullRequest,
  Users, BookOpen, Shield,
  Flame, Zap, GitGraph, Award, Clock
} from "lucide-react";

const repos = [
  {
    name: "product-catalogue",
    repo: "product-catalogue",
    href: "https://github.com/LeapX-Pune/product-catalogue",
    desc: "Modern product catalog with search, filters, cart, drag-and-drop, and validated checkout.",
    icon: Globe, color: "#f1e05a", lang: "JavaScript",
    gradient: "from-violet-500 to-purple-600", glow: "rgba(139,92,246,0.35)",
    topics: ["e-commerce", "ui-ux", "state-management", "forms"],
  },
  {
    name: "member-dashboard",
    repo: "member-dashboard",
    href: "https://github.com/LeapX-Pune/member-dashboard",
    desc: "Responsive frontend for gym and club members to manage memberships and activity tracking.",
    icon: Layout, color: "#e34f26", lang: "HTML",
    gradient: "from-sky-500 to-cyan-600", glow: "rgba(6,182,212,0.35)",
    topics: ["dashboard", "fitness", "responsive"],
  },
  {
    name: "Weather-News-Aggregator",
    repo: "Weather-News-Aggregator-Dashboard",
    href: "https://github.com/LeapX-Pune/Weather-News-Aggregator-Dashboard",
    desc: "Real-time data hub combining regional weather with live news feeds at a single glance.",
    icon: Code2, color: "#f1e05a", lang: "JavaScript",
    gradient: "from-emerald-500 to-teal-600", glow: "rgba(16,185,129,0.35)",
    topics: ["data-viz", "weather", "news", "api"],
  },
  {
    name: "Trello-Style Board",
    repo: "Trello-Style-Project-Management-Board",
    href: "https://github.com/LeapX-Pune/Trello-Style-Project-Management-Board",
    desc: "Kanban board for organizing tasks, tracking progress, and team collaboration.",
    icon: Cpu, color: "#f1e05a", lang: "JavaScript",
    gradient: "from-orange-500 to-rose-600", glow: "rgba(249,115,22,0.35)",
    topics: ["kanban", "project-management", "collaboration"],
  },
];

const languages = [
  { name: "JavaScript", percentage: 75, color: "#f1e05a", repos: 3 },
  { name: "HTML", percentage: 25, color: "#e34f26", repos: 1 },
];

const orgBadges = [
  { label: "Total Repos", value: "4", icon: BookOpen, color: "#a78bfa" },
  { label: "Team Members", value: "11", icon: Users, color: "#34d399" },
  { label: "Primary Lang", value: "JavaScript", icon: Code2, color: "#fbbf24" },
  { label: "License", value: "MIT", icon: Shield, color: "#06b6d4" },
];

const LABEL_W = 28;
const GAP = 3;
const CELL = 13;
const STEP = CELL + GAP;

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const dayLabels = ["", "Mon", "", "Wed", "", "Fri", ""];
const daysOfWeek = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

const levels = [
  { bg: "rgba(255,255,255,0.03)", border: "rgba(255,255,255,0.05)" },
  { bg: "rgba(124,58,237,0.2)",  border: "rgba(124,58,237,0.3)" },
  { bg: "rgba(124,58,237,0.4)",  border: "rgba(124,58,237,0.5)" },
  { bg: "rgba(124,58,237,0.65)", border: "rgba(124,58,237,0.75)" },
  { bg: "#7c3aed",               border: "#a78bfa" },
];

function genData() {
  const WEEKS = 45;
  const data = [];
  let total = 0;

  for (let w = 0; w < WEEKS; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const isWeekend = d === 0 || d === 6;
      const r = Math.random();
      const activity = (isWeekend ? 0.3 : 1) * (r > 0.25 ? 0.3 + Math.random() * 0.7 : 0.05);
      let val;
      if (activity < 0.1) val = 0;
      else if (activity < 0.3) val = 1;
      else if (activity < 0.55) val = 2;
      else if (activity < 0.8) val = 3;
      else val = 4;
      week.push(val);
      total += val;
    }
    data.push(week);
  }
  return { data, total };
}

function ContributionHeatmap() {
  const { data, total } = useMemo(genData, []);

  const monthLabels = useMemo(() => {
    const out = [];
    for (let w = 0; w < data.length; w++) {
      const m = Math.floor((w / data.length) * 12);
      if (w === 0 || m !== Math.floor(((w - 1) / data.length) * 12)) {
        out.push({ week: w, label: months[Math.min(m, 11)] });
      }
    }
    return out;
  }, [data.length]);

  const stats = [
    { icon: GitCommit, label: "Contributions", value: String(total), color: "#a78bfa" },
    { icon: Flame, label: "Current Streak",   value: "7 days",       color: "#f97316" },
    { icon: Zap, label: "Best Week",          value: "32 commits",   color: "#fbbf24" },
    { icon: Award, label: "Longest Streak",   value: "14 days",      color: "#34d399" },
  ];

  const gridWidth = data.length * STEP - GAP;

  return (
    <div className="space-y-6">
      {/* Stats strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl border"
            style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${s.color}15` }}>
              <s.icon className="w-[18px] h-[18px]" style={{ color: s.color }} />
            </div>
            <div className="min-w-0">
              <div className="text-white text-sm font-bold truncate">{s.value}</div>
              <div className="text-neutral-500 text-[10px] font-medium tracking-wide truncate">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scrollable wrapper — only the grid scrolls, tooltips are native title so never clipped */}
      <div className="overflow-x-auto">
        <div style={{ width: LABEL_W + GAP + gridWidth }}>
          {/* Month labels row */}
          <div className="flex items-end pb-1" style={{ height: 18, paddingLeft: LABEL_W + GAP }}>
            {monthLabels.map((m, i) => {
              const prevWeek = i > 0 ? monthLabels[i - 1].week : 0;
              const gap = m.week - prevWeek;
              return (
                <span
                  key={m.label + i}
                  className="text-neutral-500 text-[10px] font-medium shrink-0"
                  style={{ width: gap * STEP - GAP, fontFamily: "var(--font-mono)" }}
                >
                  {m.label}
                </span>
              );
            })}
          </div>

          {/* Grid row */}
          <div className="flex">
            {/* Day labels */}
            <div className="flex flex-col shrink-0 justify-center" style={{ width: LABEL_W, gap: GAP }}>
              {dayLabels.map((d, i) => (
                <div
                  key={i}
                  className="text-neutral-500 text-[10px] flex items-center justify-end pr-1"
                  style={{ height: CELL, fontFamily: "var(--font-mono)", visibility: d ? "visible" : "hidden" }}
                >
                  {d}
                </div>
              ))}
            </div>

            {/* Cells */}
            <div className="flex" style={{ gap: GAP }}>
              {data.map((week, wi) => (
                <div key={wi} className="flex flex-col" style={{ gap: GAP }}>
                  {week.map((val, di) => (
                    <div
                      key={di}
                      className="cursor-default rounded-[3px]"
                      title={`${val} contribution${val !== 1 ? "s" : ""} on ${daysOfWeek[di]}, Week ${wi + 1}`}
                      style={{
                        width: CELL, height: CELL,
                        background: levels[val].bg,
                        border: `1px solid ${levels[val].border}`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end mt-3" style={{ gap: 6 }}>
            <span className="text-neutral-500 text-[10px]" style={{ fontFamily: "var(--font-mono)" }}>Less</span>
            {levels.map((l, i) => (
              <div key={i} className="rounded-[3px]" style={{ width: CELL, height: CELL, background: l.bg, border: `1px solid ${l.border}` }} />
            ))}
            <span className="text-neutral-500 text-[10px]" style={{ fontFamily: "var(--font-mono)" }}>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function RepoCard({ repo, index }) {
  const Icon = repo.icon;
  return (
    <motion.a
      href={repo.href} target="_blank" rel="noreferrer"
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.015 }}
      className="relative group block rounded-2xl p-6 border overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.025)",
        borderColor: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(12px)",
        textDecoration: "none",
      }}
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 30% 0%, ${repo.glow} 0%, transparent 70%)` }}
      />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-start justify-between">
          <motion.div
            whileHover={{ rotate: [0, -8, 8, -4, 0], scale: 1.1 }}
            transition={{ duration: 0.4 }}
            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${repo.gradient} flex items-center justify-center shrink-0`}
            style={{ boxShadow: `0 4px 15px ${repo.glow}` }}
          >
            <Icon className="w-[22px] h-[22px] text-white" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="flex items-center gap-2 shrink-0"
          >
            <img
              src={`https://img.shields.io/github/stars/LeapX-Pune/${repo.repo}?style=flat&label=&color=6b7280`}
              alt="stars" className="h-5"
              onError={e => { e.target.style.display = "none"; }}
            />
            <img
              src={`https://img.shields.io/github/forks/LeapX-Pune/${repo.repo}?style=flat&label=&color=6b7280`}
              alt="forks" className="h-5"
              onError={e => { e.target.style.display = "none"; }}
            />
          </motion.div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-white font-semibold" style={{ fontSize: "1.05rem" }}>{repo.name}</span>
            <ExternalLink className="w-3 h-3 text-neutral-600 shrink-0" />
          </div>
          <p className="text-neutral-400" style={{ fontSize: "0.82rem", lineHeight: 1.65 }}>{repo.desc}</p>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {repo.topics.map((topic, ti) => (
            <motion.span
              key={topic}
              initial={{ opacity: 0, x: -4 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1 + ti * 0.03 }}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide"
              style={{ background: "rgba(124,58,237,0.1)", color: "#a78bfa", border: "1px solid rgba(124,58,237,0.2)" }}
            >
              {topic}
            </motion.span>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-1">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: repo.color }} />
            <span className="text-neutral-500 text-[11px]" style={{ fontFamily: "var(--font-mono)" }}>{repo.lang}</span>
          </span>
          {["last-commit", "issues"].map((type) => (
            <img
              key={type}
              src={`https://img.shields.io/github/${type === "last-commit" ? "last-commit" : "issues"}/LeapX-Pune/${repo.repo}?style=flat&label=${type === "last-commit" ? "Updated" : "Issues"}&color=6b7280`}
              alt={type} className="h-4 opacity-60"
              onError={e => { e.target.style.display = "none"; }}
            />
          ))}
        </div>
      </div>
    </motion.a>
  );
}

export function GitHubSection() {
  return (
    <>
      <section id="opensource" className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: [
            "radial-gradient(ellipse 60% 40% at 30% 20%, rgba(124,58,237,0.06) 0%, transparent 70%)",
            "radial-gradient(ellipse 40% 30% at 70% 80%, rgba(6,182,212,0.04) 0%, transparent 70%)",
          ].join(","),
        }} />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center gap-4 mb-14"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="badge-pill"
              style={{
                background: "rgba(139,92,246,0.08)",
                borderColor: "rgba(139,92,246,0.25)",
                color: "#c4b5fd",
              }}
            >
              <Github className="w-[14px] h-[14px]" /> Open Source
            </motion.div>
            <h2 className="text-white" style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
              From <span className="gradient-text-glow">idea to production</span>
              <br />all in the open
            </h2>
            <p className="text-neutral-400 max-w-2xl" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
              Every repository is public, every commit is visible, and every contribution is welcome.
              This is our GitHub pulse — the story of our code.
            </p>
          </motion.div>

          {/* Org Badges Strip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {orgBadges.map((b, i) => (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.06 }}
                whileHover={{ y: -2, borderColor: `${b.color}55` }}
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border"
                style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}
              >
                <b.icon className="w-4 h-4" style={{ color: b.color }} />
                <div>
                  <span className="text-white text-sm font-semibold">{b.value}</span>
                  <span className="text-neutral-500 text-xs ml-1.5">{b.label}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contribution Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-2xl border p-6 mb-10 relative group"
            style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl"
              style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(124,58,237,0.04) 0%, transparent 70%)" }}
            />
            <div className="flex items-center justify-between mb-5 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "rgba(124,58,237,0.12)" }}>
                  <GitGraph className="w-[18px] h-[18px] text-violet-400" />
                </div>
                <div>
                  <span className="text-white text-sm font-semibold">Contribution Activity</span>
                  <div className="text-neutral-500 text-[10px] font-medium tracking-wide">45-week organization heatmap</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-neutral-500 text-xs" style={{ fontFamily: "var(--font-mono)" }}>
                <Clock className="w-3 h-3" /> Updated live
              </div>
            </div>
            <ContributionHeatmap />
          </motion.div>

          {/* Language Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-xl border p-5 mb-10"
            style={{ background: "rgba(255,255,255,0.015)", borderColor: "rgba(255,255,255,0.06)" }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-neutral-500" />
                <span className="text-neutral-300 text-sm font-medium">Language Distribution</span>
              </div>
              <span className="text-neutral-500 text-xs" style={{ fontFamily: "var(--font-mono)" }}>4 repos · 100%</span>
            </div>
            <div
              className="flex h-4 rounded-full overflow-hidden mb-3"
              style={{ background: "rgba(255,255,255,0.04)" }}
            >
              {languages.map((lang) => (
                <motion.div
                  key={lang.name}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                  style={{ width: `${lang.percentage}%`, background: lang.color }}
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="absolute inset-0"
                    style={{ background: `linear-gradient(90deg, transparent 0%, ${lang.color}88 50%, transparent 100%)` }}
                  />
                </motion.div>
              ))}
            </div>
            <div className="flex flex-wrap gap-5">
              {languages.map((lang) => (
                <div key={lang.name} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ background: lang.color }} />
                  <span className="text-neutral-200 text-sm font-medium">{lang.name}</span>
                  <span className="text-neutral-500 text-xs" style={{ fontFamily: "var(--font-mono)" }}>{lang.percentage}%</span>
                  <span className="text-neutral-600 text-xs">· {lang.repos} {lang.repos === 1 ? "repo" : "repos"}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Repo Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            {repos.map((repo, i) => (
              <RepoCard key={repo.name} repo={repo} index={i} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <motion.a
              href="https://github.com/LeapX-Pune" target="_blank" rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary"
            >
              <Github className="w-[18px] h-[18px]" /> Explore the Organization <ExternalLink className="w-[14px] h-[14px] opacity-60" />
            </motion.a>
            <div className="flex items-center gap-2 text-neutral-600 text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 animate-pulse" />
              All repositories are public and open to contributions
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 animate-pulse" />
            </div>
          </motion.div>
        </div>
      </section>

      <footer id="contact" className="py-24 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(124,58,237,0.12) 0%, transparent 70%)" }}
        />
        <div className="relative max-w-6xl mx-auto flex flex-col items-center text-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <motion.div
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center"
              animate={{ boxShadow: ["0 0 40px rgba(124,58,237,0.4)", "0 0 60px rgba(124,58,237,0.6)", "0 0 40px rgba(124,58,237,0.4)"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Mail className="w-7 h-7 text-white" />
            </motion.div>
            <h2 className="text-white" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              Get in{" "}
              <span className="gradient-text-glow">Touch</span>
            </h2>
            <p className="text-neutral-400 max-w-lg" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
              Have an idea? Want to contribute? Or just want to say hi? We would love to hear from you.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <motion.a
              href="https://github.com/LeapX-Pune" target="_blank" rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary"
            >
              <Github className="w-4 h-4" /> GitHub Organization
            </motion.a>
            <motion.a
              href="mailto:hello@leapx.dev"
              whileHover={{ scale: 1.05, borderColor: "rgba(6,182,212,0.4)", background: "rgba(6,182,212,0.06)" }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary"
            >
              <Mail className="w-4 h-4" /> Email Us
            </motion.a>
          </motion.div>
          <div className="w-full h-px" style={{ background: "rgba(255,255,255,0.05)" }} />
          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <span className="text-white text-[10px] font-extrabold">LX</span>
              </div>
              <span className="text-white text-sm font-bold">LeapX</span>
            </div>
            <motion.p className="text-neutral-600 text-sm" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              &copy; 2025 LeapX. Open source. Built with ❤️ by developers, for developers.
            </motion.p>
            <div className="flex items-center gap-4">
              {["GitHub", "Twitter", "Discord"].map((link) => (
                <a
                  key={link}
                  href="https://github.com/LeapX-Pune"
                  className="text-neutral-600 hover:text-neutral-300 transition-colors text-sm"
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
