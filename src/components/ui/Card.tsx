import { useRef, type MouseEvent } from "react";
import { useTheme } from "../../context/ThemeContext";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function Card({ children, className = "", style }: CardProps) {
  const { dark } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--cx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--cy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      style={style}
      className={`glass-luminous group relative overflow-hidden rounded-[26px] border p-6 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1.5 ${
        dark
          ? "border-white/[0.09] bg-[#14111c]/72 hover:border-white/20"
          : "border-[#1c171e]/[0.08] bg-white/82 shadow-[0_12px_40px_rgba(28,23,30,0.04)] hover:border-[#1c171e]/20"
      } ${className}`}
    >
      {/* Interactive palette-reactive radial spotlight */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(340px_circle_at_var(--cx,50%)_var(--cy,50%),var(--glow),transparent_58%)]" />
      <div
        style={{ backgroundColor: "var(--glow)" }}
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl opacity-0 transition duration-500 group-hover:opacity-80"
      />
      <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition group-hover:animate-[shineMove_1.1s_ease] group-hover:opacity-100" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
