import { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
};

export function FairyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { dark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;

    const mouse = { x: -9999, y: -9999, active: false };
    const palette = dark
      ? ["#f6d6dc", "#d99ba5", "#e7c9a9", "#c8b6e2", "#ffffff"]
      : ["#b86b77", "#9b729f", "#c9968d", "#a685b8", "#d49da6"];

    const count = Math.min(52, Math.max(26, Math.floor((width * height) / 26000)));
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.15 - Math.random() * 0.35,
      r: 1.2 + Math.random() * 2.2,
      alpha: 0.3 + Math.random() * 0.55,
      twinkleSpeed: 0.015 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onLeave = () => {
      mouse.active = false;
    };

    const onClick = (e: MouseEvent) => {
      // Gentle outward ripple push on nearby fairy particles
      for (const p of particles) {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 160 && dist > 1) {
          const force = (160 - dist) / 160;
          p.vx += (dx / dist) * force * 2.2;
          p.vy += (dy / dist) * force * 2.2;
        }
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onClick, { passive: true });

    const drawStar = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.shadowBlur = dark ? 12 : 6;
      ctx.shadowColor = color;
      ctx.beginPath();
      ctx.moveTo(x, y - r * 1.9);
      ctx.quadraticCurveTo(x, y, x + r * 1.9, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 1.9);
      ctx.quadraticCurveTo(x, y, x - r * 1.9, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 1.9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += p.twinkleSpeed;

        // Subtle magnetic drift toward mouse
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 18) {
            p.vx += (dx / dist) * 0.035;
            p.vy += (dy / dist) * 0.035;
          }
        }

        // Gentle damping so motion stays ethereal
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 - 0.004;
        p.x += p.vx;
        p.y += p.vy;

        // Wrap edges seamlessly
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const twinkle = 0.45 + 0.55 * Math.sin(p.phase);
        const alpha = p.alpha * twinkle * (dark ? 0.95 : 0.65);

        if (p.r > 2.2) {
          drawStar(p.x, p.y, p.r * 0.85, p.color, alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = dark ? 10 : 5;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Delicate shimmering constellation lines near mouse
        if (mouse.active) {
          const dMouse = Math.hypot(mouse.x - p.x, mouse.y - p.y);
          if (dMouse < 130) {
            ctx.save();
            ctx.globalAlpha = (1 - dMouse / 130) * (dark ? 0.22 : 0.16);
            ctx.strokeStyle = dark ? "#d99ba5" : "#b86b77";
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onClick);
    };
  }, [dark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
