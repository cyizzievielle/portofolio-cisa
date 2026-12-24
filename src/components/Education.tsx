import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { SectionTitle } from "./ui/SectionTitle";
import { HiAcademicCap, HiCpuChip } from "react-icons/hi2";
import { MotionReveal } from "./ui/MotionPrimitives";

const icons = [<HiAcademicCap key="cap" />, <HiCpuChip key="chip" />];

export function Education() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";
  const line = dark ? "border-white/[0.09]" : "border-[#1c171e]/[0.09]";

  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionTitle
        index="02"
        label={t.education.label}
        title={t.education.title}
        italicWord={t.education.italic}
      />

      {/* Architectural Ledger Rows — clean vertical accent instead of generic cards */}
      <div className={`mx-auto max-w-4xl border-t ${line}`}>
        {t.education.items.map((item, i) => (
          <MotionReveal key={item.school} delay={i * 0.1}>
            <div
              className={`group grid gap-3 border-b py-7 transition-colors duration-300 sm:grid-cols-[140px_1fr] sm:gap-8 ${line}`}
            >
              {/* Left Period + Icon */}
              <div className="flex items-center justify-between sm:flex-col sm:items-start sm:justify-start sm:gap-3">
                <span className="font-mono-meta text-xs tabular-nums accent-text">
                  {item.period}
                </span>
                <span
                  className={`grid h-9 w-9 place-items-center rounded-xl border text-base transition-colors ${
                    dark
                      ? "border-white/10 bg-white/[0.03] text-[#d99ba5]"
                      : "border-[#1c171e]/10 bg-white text-[#b86b77]"
                  }`}
                >
                  {icons[i]}
                </span>
              </div>

              {/* Right Content */}
              <div>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-medium tracking-tight">
                  {item.school}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-medium accent-text">
                  {item.major}
                </p>
                <p className={`mt-3 text-xs sm:text-sm leading-relaxed ${muted}`}>
                  {item.desc}
                </p>
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
