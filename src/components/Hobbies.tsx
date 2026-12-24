import { useTheme } from "../context/ThemeContext";
import { SectionTitle } from "./ui/SectionTitle";
import { hobbies } from "../data/hobbies";

export function Hobbies() {
  const { dark } = useTheme();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  return (
    <section id="hobbies" className="reveal mx-auto max-w-6xl px-5 py-20">
      <SectionTitle index="08" label="Off-Screen" title="Things I" italicWord="Enjoy" />

      <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
        {hobbies.map((hobby, index) => (
          <div
            key={hobby.title}
            style={{ animationDelay: `${index * 60}ms` }}
            className={`group flex min-w-[250px] max-w-[250px] snap-center flex-col rounded-[22px] border p-5 backdrop-blur-xl transition-all duration-400 hover:-translate-y-1 sm:min-w-0 sm:max-w-none ${
              dark
                ? "border-white/[0.08] bg-[#15111b]/70 hover:border-[#d99ba5]/30"
                : "border-[#1c171e]/[0.08] bg-white/80 hover:border-[#b86b77]/30 shadow-[0_8px_30px_rgba(28,23,30,0.03)]"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div
                className={`grid h-10 w-10 place-items-center rounded-xl border text-lg transition-all duration-300 ${
                  dark
                    ? "border-white/10 bg-white/[0.04] text-[#d99ba5] group-hover:bg-[#d99ba5] group-hover:text-[#0b090e]"
                    : "border-[#1c171e]/10 bg-[#faf8f5] text-[#b86b77] group-hover:bg-[#1c171e] group-hover:text-white"
                }`}
              >
                {hobby.iconElement}
              </div>
              <span className={`font-mono-meta text-[10px] ${muted}`}>
                0{index + 1}
              </span>
            </div>

            <h3 className="font-serif-display text-xl font-semibold transition-colors group-hover:text-[#b86b77] dark:group-hover:text-[#d99ba5]">
              {hobby.title}
            </h3>
            <p className={`mt-2 text-xs leading-relaxed ${muted}`}>{hobby.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
