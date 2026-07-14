import { useCallback } from "react";
import { Toaster, toast } from "sonner";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TechStackSection } from "./components/TechStackSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { TeamSection } from "./components/TeamSection";
import { GitHubSection } from "./components/GitHubSection";
import { useEasterEgg } from "./hooks/useEasterEgg";

export default function App() {
  const handleEasterEgg = useCallback(() => {
    toast("🎉 You found the secret!", {
      description: "You're clearly a 10x developer. Welcome to the inner circle, LeapX legend.",
      duration: 5000,
      style: {
        background: "rgba(15, 15, 22, 0.97)",
        border: "1px solid rgba(124,58,237,0.4)",
        color: "#f4f4f8",
        backdropFilter: "blur(20px)",
        boxShadow: "0 0 40px rgba(124,58,237,0.3)",
      },
    });
  }, []);

  useEasterEgg(handleEasterEgg);

  return (
    <div
      className="min-h-screen"
      style={{
        background: "#0a0a0f",
        fontFamily: "var(--font-sans, 'Inter', system-ui, sans-serif)",
        scrollBehavior: "smooth",
      }}
    >
      <style>{`
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; background: transparent; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(124,58,237,0.3); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(124,58,237,0.6); }
        * { scrollbar-width: thin; scrollbar-color: rgba(124,58,237,0.3) transparent; }

        .section-divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
          max-width: 72rem;
          margin: 0 auto;
        }
      `}</style>

      <Navbar />

      <main>
        <HeroSection onEasterEgg={handleEasterEgg} />

        <div className="px-4"><div className="section-divider" /></div>

        <TechStackSection />

        <div className="px-4"><div className="section-divider" /></div>

        <ProjectsSection />

        <div className="px-4"><div className="section-divider" /></div>

        <TeamSection />

        <div className="px-4"><div className="section-divider" /></div>

        <GitHubSection />
      </main>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "rgba(15, 15, 22, 0.97)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#f4f4f8",
          },
        }}
      />
    </div>
  );
}
