import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { MotionReveal } from "./ui/MotionPrimitives";

export function About() {
  const { dark } = useTheme();
  const { t, lang } = useLanguage();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";
  const line = dark ? "border-white/[0.09]" : "border-[#1c171e]/[0.09]";

  const facts = [
    [lang === "id" ? "Status" : "Status", "Fresh Graduate"],
    [lang === "id" ? "Jurusan" : "Major", "Manajemen Informatika"],
    [lang === "id" ? "Kampus" : "University", "Universitas Sriwijaya"],
    [lang === "id" ? "Domisili" : "Location", "Palembang, ID"],
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      {/* Open Editorial Magazine Layout — No heavy boxed cards */}
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 items-start">
        <MotionReveal>
          <p className="font-mono-meta text-[11px] accent-text mb-3">
            01 — {t.about.label}
          </p>
          <h2 className="font-creative text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.03em]">
            {t.about.title}{" "}
            <span className="font-serif-display italic font-medium tracking-normal accent-gradient-text animate-gradient-x">
              {t.about.italic}
            </span>
          </h2>
          <p className={`mt-5 text-sm sm:text-base leading-relaxed ${muted}`}>
            {t.about.body}
          </p>
        </MotionReveal>

        {/* Clean Hairline Ledger */}
        <MotionReveal delay={0.1} className={`border-t pt-2 ${line}`}>
          {facts.map(([k, v]) => (
            <div
              key={k}
              className={`flex items-center justify-between border-b py-3.5 text-xs sm:text-sm ${line}`}
            >
              <span className={muted}>{k}</span>
              <span className="font-medium">{v}</span>
            </div>
          ))}
        </MotionReveal>
      </div>

      {/* 3 Creative Bento Pillars */}
      <div className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-5">
        {t.about.pillars.map((p, idx) => (
          <MotionReveal
            key={p.num}
            delay={0.08 * idx}
            className={`creative-card group relative overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
              dark
                ? "border-white/[0.09] bg-[#13101a]/75 hover:border-[var(--accent)]/45"
                : "border-[#1c171e]/[0.09] bg-white/80 hover:border-[var(--accent)]/45"
            }`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-creative text-lg sm:text-xl font-bold tracking-tight">
                {p.title}
              </h3>
              <span className="font-mono-meta text-[11px] accent-text">{p.num}</span>
            </div>
            <p className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${muted}`}>
              {p.desc}
            </p>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
