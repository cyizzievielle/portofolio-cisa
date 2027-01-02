import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { SectionTitle } from "./ui/SectionTitle";
import { ProjectModal } from "./ui/ProjectModal";
import { projects, type Project } from "../data/projects";
import { ArrowUpRightIcon, CustomIcon } from "./ui/CustomIcons";
import { MotionReveal, Tilt3DCard } from "./ui/MotionPrimitives";

const FILTERS = ["All", "Websites", "Bots", "Systems"] as const;
type Filter = (typeof FILTERS)[number];

function ProjectCard({
  project,
  index,
  dark,
  onOpen,
  caseStudyLabel,
  visitLabel,
}: {
  project: Project;
  index: number;
  dark: boolean;
  onOpen: () => void;
  caseStudyLabel: string;
  visitLabel: string;
}) {
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.42, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Tilt3DCard maxTilt={8} onClick={onOpen}>
        <article
          className={`creative-card group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border p-4 backdrop-blur-xl transition-[box-shadow,border-color] duration-300 ${
            dark
              ? "border-white/[0.09] bg-[#13101a]/86 hover:border-[var(--accent)]/45 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
              : "border-[#1c171e]/[0.09] bg-white/88 shadow-[0_12px_36px_rgba(28,23,30,0.04)] hover:border-[var(--accent)]/45 hover:shadow-[0_24px_60px_var(--glow)]"
          }`}
        >
          {/* Cursor spotlight */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,50%),var(--glow),transparent_50%)]" />

          <div>
            {/* 3D elevated cover preview */}
            <div
              style={{ transform: "translateZ(24px)" }}
              className={`relative mb-4 h-44 overflow-hidden rounded-[18px] bg-gradient-to-br ${project.accent} text-white`}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-5 animate-gradient-x">
                  <div
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                  <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:rotate-3 animate-float">
                    <CustomIcon name={project.icon} size={26} />
                  </div>
                  <p className="relative mt-3 font-serif-display text-lg italic tracking-wide text-white/95">
                    {project.title}
                  </p>
                  {project.live && (
                    <span className="relative mt-1 font-mono-meta text-[9px] tracking-widest uppercase text-white/75">
                      {project.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>
                  )}
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

              <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                {project.live ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 font-mono-meta text-[9px] uppercase tracking-wider text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live
                  </span>
                ) : (
                  <span />
                )}
                <span className="rounded-full bg-black/40 px-2.5 py-1 font-mono-meta text-[10px] text-white backdrop-blur-md">
                  {project.year}
                </span>
              </div>
            </div>

            {/* Metadata */}
            <div className="px-1" style={{ transform: "translateZ(14px)" }}>
              <p className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#b86b77] dark:text-[#d99ba5]">
                {project.category}
              </p>
              <h3 className="mt-1.5 font-serif-display text-2xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-[#b86b77] dark:group-hover:text-[#d99ba5]">
                {project.title}
              </h3>
              <p className={`mt-2 line-clamp-2 text-xs leading-relaxed ${muted}`}>
                {project.desc}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-full border px-2.5 py-0.5 font-mono-meta text-[10px] ${
                      dark
                        ? "border-white/[0.08] bg-white/[0.03] text-[#9e93a3]"
                        : "border-[#1c171e]/[0.08] bg-[#faf8f5] text-[#6e6370]"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div
            style={{ transform: "translateZ(16px)" }}
            className={`relative mt-5 flex items-center justify-between border-t pt-4 px-1 ${
              dark ? "border-white/[0.08]" : "border-[#1c171e]/[0.08]"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onOpen}
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#b86b77] dark:text-[#d99ba5] transition hover:opacity-80"
            >
              <span>{caseStudyLabel}</span>
              <ArrowUpRightIcon size={14} />
            </button>

            <div className="flex items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium transition hover:-translate-y-0.5 ${
                    dark
                      ? "border-white/10 text-[#9e93a3] hover:border-[#d99ba5]/40 hover:text-[#f5f0eb]"
                      : "border-[#1c171e]/10 text-[#6e6370] hover:border-[#b86b77]/40 hover:text-[#1c171e]"
                  }`}
                >
                  GitHub
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[11px] font-semibold transition hover:-translate-y-0.5 ${
                    dark
                      ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[var(--accent)]"
                      : "bg-[#1c171e] text-[#faf8f5] hover:bg-[var(--accent)]"
                  }`}
                >
                  <span>{visitLabel}</span>
                  <ArrowUpRightIcon size={12} />
                </a>
              )}
            </div>
          </div>
        </article>
      </Tilt3DCard>
    </motion.div>
  );
}

export function Projects() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.type === filter)),
    [filter]
  );

  const count = (f: Filter) =>
    f === "All" ? projects.length : projects.filter((p) => p.type === f).length;

  return (
    <>
      <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
        <MotionReveal>
          <SectionTitle index="06" label={t.projects.label} title={t.projects.title} italicWord={t.projects.italic} />
          <p className={`mx-auto -mt-8 mb-10 max-w-xl text-center text-sm leading-relaxed ${muted}`}>
            {t.projects.subtitle}
          </p>
        </MotionReveal>

        {/* Animated Sliding Pill Filter Bar */}
        <div className="mb-10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative min-h-[40px] shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-300 ${
                  active
                    ? dark
                      ? "border-transparent text-[#0b090e]"
                      : "border-transparent text-[#faf8f5]"
                    : dark
                      ? "border-white/10 bg-white/[0.03] text-[#9e93a3] hover:border-[#d99ba5]/40 hover:text-[#f5f0eb]"
                      : "border-[#1c171e]/10 bg-white/75 text-[#6e6370] hover:border-[#b86b77]/40 hover:text-[#1c171e]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className={`absolute inset-0 -z-10 rounded-full ${
                      dark ? "bg-[#f5f0eb]" : "bg-[#1c171e]"
                    }`}
                  />
                )}
                {t.projects.filters[f]}{" "}
                <span className="font-mono-meta text-[10px] opacity-70">({count(f)})</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid with AnimatePresence & layout spring */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                dark={dark}
                onOpen={() => setSelectedProject(project)}
                caseStudyLabel={t.projects.caseStudy}
                visitLabel={t.projects.visit}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
}
