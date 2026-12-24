import { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { SectionTitle } from "./ui/SectionTitle";
import { experiences } from "../data/experiences";

export function Experience() {
  const { dark } = useTheme();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const containerRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(0);
  const [activeItems, setActiveItems] = useState<boolean[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const startY = windowHeight * 0.82;
      const endY = windowHeight * 0.35 - rect.height;

      const pct = Math.max(0, Math.min(100, ((startY - rect.top) / (startY - endY)) * 100));
      setLineHeight(pct);

      const items = containerRef.current.querySelectorAll(".timeline-item");
      const states: boolean[] = [];
      items.forEach((item, index) => {
        states[index] = item.getBoundingClientRect().top < windowHeight * 0.72;
      });
      setActiveItems(states);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    setTimeout(handleScroll, 100);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section id="experience" className="reveal mx-auto max-w-6xl px-5 py-20">
      <SectionTitle index="03" label="Experience" title="Work &" italicWord="Organization" />

      <div ref={containerRef} className="relative mx-auto max-w-3xl">
        {/* Track */}
        <div
          className={`absolute left-3.5 top-3 bottom-3 w-px ${
            dark ? "bg-white/10" : "bg-[#1c171e]/10"
          }`}
        />
        {/* Active Progress */}
        <div
          className="absolute left-3.5 top-3 w-px bg-gradient-to-b from-[#b86b77] to-[#8b6b8f] transition-all duration-300 ease-out"
          style={{ height: `${lineHeight}%` }}
        />

        {experiences.map((item, i) => {
          const isActive = activeItems[i];
          return (
            <div key={item.title} className="timeline-item relative mb-8 last:mb-0 pl-12">
              <div
                className={`absolute left-[9px] top-8 z-10 h-3 w-3 rounded-full border-2 transition-all duration-500 ${
                  isActive
                    ? "border-[#b86b77] bg-[#b86b77] dark:border-[#d99ba5] dark:bg-[#d99ba5] scale-125 shadow-[0_0_14px_rgba(184,107,119,0.55)]"
                    : dark
                      ? "border-white/25 bg-[#0b090e]"
                      : "border-[#1c171e]/25 bg-[#faf8f5]"
                }`}
              />

              <div
                className={`rounded-[24px] border p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 ${
                  dark
                    ? isActive
                      ? "border-[#d99ba5]/25 bg-[#15111b]/85"
                      : "border-white/[0.08] bg-[#15111b]/60"
                    : isActive
                      ? "border-[#b86b77]/25 bg-white/90 shadow-[0_12px_36px_rgba(184,107,119,0.06)]"
                      : "border-[#1c171e]/[0.08] bg-white/70"
                }`}
              >
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[#b86b77] dark:text-[#d99ba5]">
                  {item.role}
                </span>
                <h3 className="mt-2 font-serif-display text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className={`mt-2.5 text-sm leading-relaxed ${muted}`}>{item.desc}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full border px-3 py-1 font-mono-meta text-[10px] ${
                        dark
                          ? "border-white/10 bg-white/[0.03] text-[#9e93a3]"
                          : "border-[#1c171e]/10 bg-[#faf8f5] text-[#6e6370]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
