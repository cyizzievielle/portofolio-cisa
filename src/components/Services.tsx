import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { SectionTitle } from "./ui/SectionTitle";
import { CustomIcon } from "./ui/CustomIcons";
import { MotionReveal } from "./ui/MotionPrimitives";
import { FiChevronDown } from "react-icons/fi";

export function Services() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";
  const line = dark ? "border-white/[0.09]" : "border-[#1c171e]/[0.09]";

  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionTitle
        index="04"
        label={t.services.label}
        title={t.services.title}
        italicWord={t.services.italic}
      />

      {/* Interactive Studio Accordion List (distinct on mobile & sleek on desktop) */}
      <div className={`mx-auto max-w-4xl border-t ${line}`}>
        {t.services.items.map((item, i) => {
          const isOpen = activeIdx === i;
          return (
            <MotionReveal key={item.title} delay={i * 0.08}>
              <div className={`border-b transition-colors ${line}`}>
                <button
                  type="button"
                  onClick={() => setActiveIdx(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono-meta text-xs accent-text">
                      {item.num}
                    </span>
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-300 ${
                        isOpen
                          ? dark
                            ? "border-[#d99ba5]/40 bg-[#d99ba5]/15 text-[#d99ba5]"
                            : "border-[#b86b77]/40 bg-[#b86b77]/15 text-[#b86b77]"
                          : dark
                            ? "border-white/10 bg-white/[0.03] text-[#9e93a3]"
                            : "border-[#1c171e]/10 bg-white text-[#6e6370]"
                      }`}
                    >
                      <CustomIcon name={item.icon} size={18} />
                    </span>
                    <h3 className="font-serif-display text-2xl sm:text-3xl font-medium tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`shrink-0 ${muted}`}
                  >
                    <FiChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className={`pb-6 pl-0 sm:pl-[88px] max-w-2xl text-sm leading-relaxed ${muted}`}>
                        {item.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
