import { useEffect } from "react";

const FAIRY_COLORS = ["#f6d6dc", "#d99ba5", "#e7c9a9", "#c8b6e2", "#ffffff"];

export function useCursorEffect() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const fairy = document.getElementById("cursorFairy") as HTMLDivElement | null;
    if (!fairy) return;

    let lastSpawn = 0;

    const spawnFairyDust = (x: number, y: number, burst = false) => {
      const dust = document.createElement("span");
      const isStar = burst || Math.random() > 0.45;
      dust.className = isStar ? "fairy-dust fairy-star" : "fairy-dust fairy-mote";

      const size = isStar ? 7 + Math.random() * 7 : 3 + Math.random() * 4;
      const dx = (Math.random() - 0.5) * (burst ? 56 : 26);
      const dy = burst ? (Math.random() - 0.5) * 56 : 12 + Math.random() * 24;
      const color = FAIRY_COLORS[Math.floor(Math.random() * FAIRY_COLORS.length)];

      dust.style.left = `${x + (Math.random() - 0.5) * 10}px`;
      dust.style.top = `${y + (Math.random() - 0.5) * 10}px`;
      dust.style.width = `${size}px`;
      dust.style.height = `${size}px`;
      dust.style.color = color;
      dust.style.setProperty("--dx", `${dx}px`);
      dust.style.setProperty("--dy", `${dy}px`);

      if (isStar) {
        dust.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%"><path d="M12 2l2 7.5L21.5 12 14 14.5 12 22l-2-7.5L2.5 12 10 9.5 12 2z"/></svg>`;
      }

      document.body.appendChild(dust);
      setTimeout(() => dust.remove(), 820);
    };

    const onMove = (e: MouseEvent) => {
      fairy.style.left = `${e.clientX}px`;
      fairy.style.top = `${e.clientY}px`;
      fairy.style.opacity = "1";

      const now = performance.now();
      if (now - lastSpawn > 28) {
        lastSpawn = now;
        spawnFairyDust(e.clientX, e.clientY, false);
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, .tilt-card")
      );
      fairy.classList.toggle("is-hovering", interactive);
    };

    const onDown = (e: MouseEvent) => {
      for (let i = 0; i < 6; i++) {
        spawnFairyDust(e.clientX, e.clientY, true);
      }
    };

    const onLeave = () => {
      fairy.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);
}
