import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { SectionTitle } from "./ui/SectionTitle";
import { skillGroups } from "../data/skills";
import { PhysicsSkills } from "./ui/PhysicsSkills";
import { CustomIcon, GamepadIcon, LayersIcon } from "./ui/CustomIcons";
import { MotionReveal } from "./ui/MotionPrimitives";

export function Skills() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const [showPhysics, setShowPhysics] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const pillClass = dark
    ? "border-white/[0.08] bg-white/[0.03] hover:border-[#d99ba5]/35 hover:bg-white/[0.06]"
    : "border-[#1c171e]/[0.08] bg-white/90 hover:border-[#b86b77]/35 hover:bg-white shadow-xs";

  const activeGroup = skillGroups[activeTab];

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <MotionReveal>
        <SectionTitle
          index="05"
          label={t.skills.label}
          title={t.skills.title}
          italicWord={t.skills.italic}
        />

        <div className="mb-8 flex justify-center">
          <motion.button
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowPhysics(!showPhysics)}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors duration-300 ${
              dark
                ? "border-white/15 bg-white/[0.04] text-[#f5f0eb] hover:border-[#d99ba5]/50 hover:text-[#d99ba5]"
                : "border-[#1c171e]/15 bg-white text-[#1c171e] shadow-sm hover:border-[#b86b77]/50 hover:text-[#b86b77]"
            }`}
          >
            {showPhysics ? <LayersIcon size={15} /> : <GamepadIcon size={15} />}
            <span>{showPhysics ? t.skills.showGrid : t.skills.showPhysics}</span>
          </motion.button>
        </div>
      </MotionReveal>

      {showPhysics ? (
        <PhysicsSkills />
      ) : (
        <>
          {/* Mobile Interactive Category Tabs (replaces 4 monotonous stacked boxes) */}
          <div className="sm:hidden">
            <div className="mb-5 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {skillGroups.map((group, idx) => {
                const active = activeTab === idx;
                return (
                  <button
                    key={group.title}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                      active
                        ? dark
                          ? "border-transparent text-[#0b090e]"
                          : "border-transparent text-[#faf8f5]"
                        : dark
                          ? "border-white/10 bg-white/[0.03] text-[#9e93a3]"
                          : "border-[#1c171e]/10 bg-white text-[#6e6370]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeSkillTab"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className={`absolute inset-0 -z-10 rounded-full ${
                          dark ? "bg-[#f5f0eb]" : "bg-[#1c171e]"
                        }`}
                      />
                    )}
                    <CustomIcon name={group.iconName} size={14} />
                    <span>{group.title}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="flex flex-wrap gap-2.5 py-2"
              >
                {activeGroup.items.map((skill) => (
                  <div
                    key={skill.name}
                    className={`flex items-center gap-2 rounded-full border px-3.5 py-2 ${pillClass}`}
                  >
                    <span className="shrink-0 text-sm" style={{ color: skill.color }}>
                      {skill.icon}
                    </span>
                    <span className="text-xs font-medium">{skill.name}</span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop 2x2 Editorial Grid */}
          <div className="hidden gap-5 sm:grid sm:grid-cols-2">
            {skillGroups.map((group, i) => (
              <MotionReveal key={group.title} delay={i * 0.08} className="min-w-0">
                <div
                  className={`h-full min-w-0 w-full overflow-hidden rounded-[24px] border p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 ${
                    dark
                      ? "border-white/[0.08] bg-[#14111c]/75 hover:border-white/20"
                      : "border-[#1c171e]/[0.08] bg-white/80 hover:border-[#1c171e]/20"
                  }`}
                >
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border accent-text ${
                          dark
                            ? "border-white/10 bg-white/[0.04]"
                            : "border-[#1c171e]/10 bg-[#faf8f5]"
                        }`}
                      >
                        <CustomIcon name={group.iconName} size={17} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate font-serif-display text-xl font-semibold leading-tight">
                          {group.title}
                        </h3>
                        <p className={`truncate font-mono-meta text-[10px] uppercase tracking-widest ${muted}`}>
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className={`shrink-0 font-mono-meta text-[11px] ${muted}`}>
                      {group.items.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2, scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 transition-colors duration-200 ${pillClass}`}
                      >
                        <span className="shrink-0 text-sm" style={{ color: skill.color }}>
                          {skill.icon}
                        </span>
                        <span className="text-xs font-medium whitespace-nowrap">
                          {skill.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
