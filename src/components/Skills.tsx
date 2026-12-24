import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { SectionTitle } from "./ui/SectionTitle";
import { skillGroups } from "../data/skills";
import { PhysicsSkills } from "./ui/PhysicsSkills";
import { CustomIcon, GamepadIcon, LayersIcon } from "./ui/CustomIcons";

export function Skills() {
  const { dark } = useTheme();
  const [showPhysics, setShowPhysics] = useState(false);
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const pillClass = dark
    ? "border-white/[0.08] bg-white/[0.03] hover:border-[#d99ba5]/35 hover:bg-white/[0.06]"
    : "border-[#1c171e]/[0.08] bg-[#faf8f5]/80 hover:border-[#b86b77]/35 hover:bg-white";

  return (
    <section id="skills" className="reveal mx-auto max-w-6xl px-5 py-20">
      <SectionTitle index="05" label="Capabilities" title="Tools &" italicWord="Tech Stack" />

      <div className="mb-10 flex justify-center">
        <button
          onClick={() => setShowPhysics(!showPhysics)}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${
            dark
              ? "border-white/15 bg-white/[0.04] text-[#f5f0eb] hover:border-[#d99ba5]/50 hover:text-[#d99ba5]"
              : "border-[#1c171e]/15 bg-white text-[#1c171e] shadow-sm hover:border-[#b86b77]/50 hover:text-[#b86b77]"
          }`}
        >
          {showPhysics ? <LayersIcon size={15} /> : <GamepadIcon size={15} />}
          <span>{showPhysics ? "Switch to Editorial Grid" : "Interactive Physics Playground"}</span>
        </button>
      </div>

      {showPhysics ? (
        <PhysicsSkills />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <div
              key={group.title}
              className={`animate-card-in rounded-[24px] border p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 ${
                dark
                  ? "border-white/[0.08] bg-[#15111b]/75 hover:border-[#d99ba5]/25"
                  : "border-[#1c171e]/[0.08] bg-white/80 hover:border-[#b86b77]/25 shadow-[0_10px_35px_rgba(28,23,30,0.03)]"
              }`}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl border ${
                      dark
                        ? "border-white/10 bg-white/[0.04] text-[#d99ba5]"
                        : "border-[#1c171e]/10 bg-[#faf8f5] text-[#b86b77]"
                    }`}
                  >
                    <CustomIcon name={group.iconName} size={17} />
                  </span>
                  <div>
                    <h3 className="font-serif-display text-xl font-semibold leading-tight">
                      {group.title}
                    </h3>
                    <p className={`font-mono-meta text-[10px] uppercase tracking-widest ${muted}`}>
                      {group.subtitle}
                    </p>
                  </div>
                </div>
                <span className={`font-mono-meta text-[11px] ${muted}`}>
                  {group.items.length}
                </span>
              </div>

              <div className="relative w-full overflow-hidden no-scrollbar">
                <div className="flex w-max gap-2 animate-marquee sm:w-auto sm:animate-none sm:flex-wrap">
                  {group.items.map((skill) => (
                    <div
                      key={`${skill.name}-orig`}
                      className={`flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 transition-all duration-300 hover:-translate-y-0.5 ${pillClass}`}
                    >
                      <span className="shrink-0 text-sm" style={{ color: skill.color }}>
                        {skill.icon}
                      </span>
                      <span className="text-xs font-medium">{skill.name}</span>
                    </div>
                  ))}
                  {group.items.map((skill) => (
                    <div
                      key={`${skill.name}-dup`}
                      className={`flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 sm:hidden ${pillClass}`}
                    >
                      <span className="shrink-0 text-sm" style={{ color: skill.color }}>
                        {skill.icon}
                      </span>
                      <span className="text-xs font-medium">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
