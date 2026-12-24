import { useTheme } from "../context/ThemeContext";
import { Card } from "./ui/Card";
import { SectionTitle } from "./ui/SectionTitle";
import { HiAcademicCap, HiCpuChip } from "react-icons/hi2";

const education = [
  {
    school: "Universitas Sriwijaya",
    major: "Manajemen Informatika (Fresh Graduate)",
    period: "2023 — 2026",
    icon: <HiAcademicCap />,
    desc: "Focused on information systems, web development, database management, system analysis and design, and user-centered application development.",
  },
  {
    school: "SMK Bukit Asam",
    major: "Computer and Network Engineering (TKJ)",
    period: "2020 — 2023",
    icon: <HiCpuChip />,
    desc: "Studied computer networking fundamentals, hardware, operating systems, troubleshooting, and core information technology concepts.",
  },
];

export function Education() {
  const { dark } = useTheme();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  return (
    <section id="education" className="reveal mx-auto max-w-6xl px-5 py-20">
      <SectionTitle index="02" label="Education" title="Academic" italicWord="Journey" />
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((item, i) => (
          <Card
            key={item.school}
            className="animate-card-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex h-full flex-col">
              <div className="mb-6 flex items-center justify-between">
                <div
                  className={`grid h-11 w-11 place-items-center rounded-2xl border text-xl transition-all duration-300 ${
                    dark
                      ? "border-white/10 bg-white/[0.04] text-[#d99ba5] group-hover:bg-[#d99ba5] group-hover:text-[#0b090e]"
                      : "border-[#1c171e]/10 bg-[#faf8f5] text-[#b86b77] group-hover:bg-[#1c171e] group-hover:text-white"
                  }`}
                >
                  {item.icon}
                </div>
                <span
                  className={`rounded-full border px-3 py-1 font-mono-meta text-[11px] ${
                    dark
                      ? "border-white/10 text-[#9e93a3]"
                      : "border-[#1c171e]/10 text-[#6e6370]"
                  }`}
                >
                  {item.period}
                </span>
              </div>

              <h3 className="font-serif-display text-2xl font-semibold tracking-tight">
                {item.school}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#b86b77] dark:text-[#d99ba5]">
                {item.major}
              </p>
              <p className={`mt-4 flex-1 text-sm leading-relaxed ${muted}`}>{item.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
