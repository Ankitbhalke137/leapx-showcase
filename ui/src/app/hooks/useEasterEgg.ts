import { useEffect, useRef, useCallback } from "react";
import confetti from "canvas-confetti";

const KONAMI = [
  "ArrowUp","ArrowUp","ArrowDown","ArrowDown",
  "ArrowLeft","ArrowRight","ArrowLeft","ArrowRight",
  "b","a",
];

export function useEasterEgg(onTrigger?: () => void) {
  const sequenceRef = useRef<string[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fire = useCallback(() => {
    const duration = 4000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#7c3aed","#4f46e5","#06b6d4","#a855f7","#ec4899"],
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#7c3aed","#4f46e5","#06b6d4","#a855f7","#ec4899"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };

    frame();
    onTrigger?.();
  }, [onTrigger]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      sequenceRef.current = [...sequenceRef.current, e.key].slice(-KONAMI.length);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => { sequenceRef.current = []; }, 2000);

      if (sequenceRef.current.join(",") === KONAMI.join(",")) {
        sequenceRef.current = [];
        fire();
      }
    };

    window.addEventListener("keydown", handler);
    return () => { window.removeEventListener("keydown", handler); };
  }, [fire]);

  return { fire };
}
