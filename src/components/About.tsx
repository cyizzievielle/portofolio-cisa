import { useTheme } from "../context/ThemeContext";

const pillars = [
  { num: "01", title: "Interface Craft", desc: "Minimalist layouts with intentional typography, calm palettes, and fluid motion." },
  { num: "02", title: "System Thinking", desc: "Clean database modeling, structured workflows, and reliable full-stack architecture." },
  { num: "03", title: "Automation", desc: "Custom Discord bots and serverless utilities that make communities feel alive." },
];

export function About() {
  const { dark } = useTheme();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  return (
    <section id="about" className="reveal mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-start">
        <div>
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span className="font-mono-meta text-[11px] text-[#b86b77] dark:text-[#d99ba5]">01</span>
            <span className="h-px w-6 bg-[#b86b77]/40" />
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.26em] text-[#b86b77] dark:text-[#d99ba5]">
              About
            </span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl font-medium leading-[1.1]">
            A quiet obsession with{" "}
            <span className="italic font-normal text-[#b86b77] dark:text-[#d99ba5]">
              design &amp; systems
            </span>
            .
          </h2>
        </div>

        <div className="space-y-8">
          <p className={`text-base sm:text-lg leading-relaxed ${muted}`}>
            I am passionate about web development, information systems, database design, and
            automation. I enjoy crafting software end-to-end — from requirement planning and
            database architecture to refined, intuitive interfaces that feel effortless to use.
          </p>

          <div
            className={`grid gap-6 border-t pt-8 sm:grid-cols-3 ${
              dark ? "border-white/10" : "border-[#1c171e]/10"
            }`}
          >
            {pillars.map((p) => (
              <div key={p.num} className="group">
                <span className="font-mono-meta text-[11px] text-[#b86b77] dark:text-[#d99ba5]">
                  {p.num}
                </span>
                <h3 className="mt-2 text-sm font-semibold tracking-tight">{p.title}</h3>
                <p className={`mt-1.5 text-xs leading-relaxed ${muted}`}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
