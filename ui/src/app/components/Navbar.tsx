import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Zap, Menu, X } from "lucide-react";

const links = [
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 20));
  }, [scrollY]);

  return (
    <motion.header
      style={{ "--bg-opacity": bgOpacity } as React.CSSProperties}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div
        className="absolute inset-0 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(10, 10, 15, 0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        }}
      />
      <div className="relative max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/30 group-hover:shadow-violet-500/50 transition-shadow">
            <Zap className="w-4 h-4 text-white" fill="white" />
          </div>
          <span className="text-white tracking-tight" style={{ fontSize: "1.1rem", fontWeight: 700 }}>
            Leap<span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">X</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="px-4 py-2 text-neutral-400 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/5"
              style={{ fontSize: "0.875rem", fontWeight: 500 }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="ml-2 px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 transition-all duration-200 shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40"
            style={{ fontSize: "0.875rem", fontWeight: 600 }}
          >
            GitHub
          </a>
        </nav>

        <button
          className="md:hidden text-neutral-400 hover:text-white transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden absolute top-16 left-0 right-0 border-b border-white/5"
          style={{ background: "rgba(10,10,15,0.97)", backdropFilter: "blur(20px)" }}
        >
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-4 py-3 text-neutral-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                style={{ fontSize: "0.9rem" }}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
