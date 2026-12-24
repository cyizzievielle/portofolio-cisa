import { useTheme } from "../context/ThemeContext";
import { SectionTitle } from "./ui/SectionTitle";
import { Card } from "./ui/Card";
import { CustomIcon, type FeatureIconKey } from "./ui/CustomIcons";

const services: { num: string; icon: FeatureIconKey; title: string; desc: string }[] = [
  {
    num: "01",
    icon: "palette",
    title: "Web Development",
    desc: "Building refined, responsive, and animated web applications tailored to brand aesthetics and usability.",
  },
  {
    num: "02",
    icon: "server",
    title: "System Architecture",
    desc: "Designing structured full-stack systems with clean databases, efficient workflows, and dependable APIs.",
  },
  {
    num: "03",
    icon: "bot",
    title: "Bot Automation",
    desc: "Engineering modular Discord bots for server governance, interactive economies, ticketing, and live events.",
  },
];

export function Services() {
  const { dark } = useTheme();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  return (
    <section id="services" className="reveal mx-auto max-w-6xl px-5 py-20">
      <SectionTitle index="04" label="Services" title="What I" italicWord="Craft" />

      <div className="grid gap-6 md:grid-cols-3">
        {services.map((item, i) => (
          <Card
            key={item.title}
            className="animate-card-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div
                className={`grid h-11 w-11 place-items-center rounded-2xl border transition-all duration-300 ${
                  dark
                    ? "border-white/10 bg-white/[0.04] text-[#d99ba5] group-hover:bg-[#d99ba5] group-hover:text-[#0b090e]"
                    : "border-[#1c171e]/10 bg-[#faf8f5] text-[#b86b77] group-hover:bg-[#1c171e] group-hover:text-white"
                }`}
              >
                <CustomIcon name={item.icon} size={20} />
              </div>
              <span className="font-mono-meta text-xs text-[#b86b77]/70 dark:text-[#d99ba5]/70">
                {item.num}
              </span>
            </div>

            <h3 className="mt-6 font-serif-display text-2xl font-semibold">
              {item.title}
            </h3>
            <p className={`mt-2.5 text-sm leading-relaxed ${muted}`}>{item.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
