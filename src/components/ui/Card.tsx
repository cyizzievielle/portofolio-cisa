import { useTheme } from "../../context/ThemeContext";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function Card({ children, className = "", style }: CardProps) {
  const { dark } = useTheme();

  return (
    <div
      style={style}
      className={`group relative overflow-hidden rounded-[24px] border p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 ${
        dark
          ? "border-white/[0.08] bg-[#15111b]/75 shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:border-[#d99ba5]/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
          : "border-[#1c171e]/[0.08] bg-white/80 shadow-[0_12px_40px_rgba(28,23,30,0.04)] hover:border-[#b86b77]/30 hover:shadow-[0_20px_50px_rgba(184,107,119,0.09)]"
      } ${className}`}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#b86b77]/10 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition group-hover:animate-[shineMove_1.1s_ease] group-hover:opacity-100" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
