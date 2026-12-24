import { useCountUp } from "../../hooks/useCountUp";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";

type StatItem = {
  target: number;
  suffix?: string;
  label: string;
  duration?: number;
};

function StatCounter({ target, suffix = "", label, duration = 1600 }: StatItem) {
  const { dark } = useTheme();
  const { count, ref } = useCountUp(target, duration);

  return (
    <div ref={ref} className="text-center lg:text-left">
      <p
        className={`font-serif-display text-2xl sm:text-3xl font-semibold tabular-nums leading-none ${
          dark ? "text-[#f5f0eb]" : "text-[#1c171e]"
        }`}
      >
        {count}
        <span className="text-[#b86b77] dark:text-[#d99ba5]">{suffix}</span>
      </p>
      <p
        className={`mt-1 font-mono-meta text-[9px] uppercase tracking-[0.2em] ${
          dark ? "text-[#9e93a3]" : "text-[#6e6370]"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

export function AnimatedStats() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const stats: StatItem[] = [
    { target: 20, suffix: "+", label: t.hero.stats.projects, duration: 1500 },
    { target: 3, suffix: "+", label: t.hero.stats.years, duration: 1200 },
    { target: 3, suffix: "+", label: t.hero.stats.experiences, duration: 1350 },
  ];
  return (
    <div
      className={`mt-5 inline-flex flex-wrap items-center justify-center gap-6 border-t pt-4 lg:justify-start ${
        dark ? "border-white/10" : "border-[#1c171e]/10"
      }`}
    >
      {stats.map((stat) => (
        <StatCounter key={stat.label} {...stat} />
      ))}
    </div>
  );
}
