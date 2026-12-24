import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { SectionTitle } from "./ui/SectionTitle";
import { hobbies } from "../data/hobbies";

export function Hobbies() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const current = hobbies[selected];

  return (
    <section id="hobbies" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionTitle
        index="08"
        label={t.hobbies.label}
        title={t.hobbies.title}
        italicWord={t.hobbies.italic}
      />

      {/* Mobile: Interactive Pill Cloud + Live Caption (zero repetitive boxes) */}
      <div className="sm:hidden">
        <div className="flex flex-wrap justify-center gap-2">
          {hobbies.map((hobby, idx) => {
            const active = selected === idx;
            return (
              <button
                key={hobby.title}
                type="button"
                onClick={() => setSelected(idx)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? dark
                      ? "border-transparent bg-[#f5f0eb] text-[#0b090e]"
                      : "border-transparent bg-[#1c171e] text-[#faf8f5]"
                    : dark
                      ? "border-white/10 bg-white/[0.03] text-[#9e93a3]"
                      : "border-[#1c171e]/10 bg-white text-[#6e6370]"
                }`}
              >
                <span className="text-sm">{hobby.iconElement}</span>
                <span>{hobby.title}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.title}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className={`mt-5 border-t pt-4 text-center ${
              dark ? "border-white/[0.08]" : "border-[#1c171e]/[0.08]"
            }`}
          >
            <p className={`mx-auto max-w-sm text-xs leading-relaxed ${muted}`}>
              {current.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop: Clean 3-column minimal grid */}
      <div className="hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
        {hobbies.map((hobby, index) => (
          <div
            key={hobby.title}
            className={`group flex flex-col rounded-[22px] border p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
              dark
                ? "border-white/[0.08] bg-[#14111c]/70 hover:border-white/20"
                : "border-[#1c171e]/[0.08] bg-white/80 hover:border-[#1c171e]/20"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div
                className={`grid h-10 w-10 place-items-center rounded-xl border text-lg accent-text transition-colors ${
                  dark
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-[#1c171e]/10 bg-[#faf8f5]"
                }`}
              >
                {hobby.iconElement}
              </div>
              <span className={`font-mono-meta text-[10px] ${muted}`}>
                0{index + 1}
              </span>
            </div>
            <h3 className="font-serif-display text-xl font-semibold">
              {hobby.title}
            </h3>
            <p className={`mt-2 text-xs leading-relaxed ${muted}`}>{hobby.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
