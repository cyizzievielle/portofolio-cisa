import { useMemo, useRef, useState, type MouseEvent } from "react";
import { useTheme } from "../context/ThemeContext";
import { SectionTitle } from "./ui/SectionTitle";
import { ProjectModal } from "./ui/ProjectModal";
import { projects, type Project } from "../data/projects";
import { ArrowUpRightIcon, CustomIcon } from "./ui/CustomIcons";

const FILTERS = ["All", "Websites", "Bots", "Systems"] as const;
type Filter = (typeof FILTERS)[number];

function ProjectCard({
  project,
  index,
  dark,
  onOpen,
}: {
  project: Project;
  index: number;
  dark: boolean;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-5px)`;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onOpen}
      style={{ animationDelay: `${index * 70}ms` }}
      className={`tilt-card group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border p-4 backdrop-blur-xl transition-[transform,box-shadow,border-color] duration-300 ease-out animate-card-in ${
        dark
          ? "border-white/[0.08] bg-[#15111b]/80 hover:border-[#d99ba5]/35 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
          : "border-[#1c171e]/[0.08] bg-white/85 shadow-[0_12px_36px_rgba(28,23,30,0.04)] hover:border-[#b86b77]/35 hover:shadow-[0_24px_60px_rgba(184,107,119,0.1)]"
      }`}
    >
      {/* Subtle cursor spotlight */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(360px_circle_at_var(--mx)_var(--my),rgba(184,107,119,0.12),transparent_48%)]" />

      <div>
        {/* Cover preview */}
        <div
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

          {/* Year & Live indicator */}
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
        <div className="px-1">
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
        className={`relative mt-5 flex items-center justify-between border-t pt-4 px-1 ${
          dark ? "border-white/[0.08]" : "border-[#1c171e]/[0.08]"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#b86b77] dark:text-[#d99ba5] transition hover:opacity-80"
        >
          <span>Case Study</span>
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
                  ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[#d99ba5]"
                  : "bg-[#1c171e] text-[#faf8f5] hover:bg-[#b86b77]"
              }`}
            >
              <span>Visit</span>
              <ArrowUpRightIcon size={12} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { dark } = useTheme();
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
      <section id="projects" className="reveal mx-auto max-w-6xl px-5 py-20">
        <SectionTitle index="06" label="Portfolio" title="Selected" italicWord="Works" />
        <p className={`mx-auto -mt-8 mb-10 max-w-xl text-center text-sm leading-relaxed ${muted}`}>
          Websites, full-stack systems, and Discord automation bots crafted with attention to
          detail. Click any card for the full breakdown.
        </p>

        {/* Minimalist Filter Bar */}
        <div className="mb-10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`min-h-[40px] shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 active:scale-95 ${
                  active
                    ? dark
                      ? "border-[#d99ba5] bg-[#f5f0eb] text-[#0b090e]"
                      : "border-[#1c171e] bg-[#1c171e] text-[#faf8f5]"
                    : dark
                      ? "border-white/10 bg-white/[0.03] text-[#9e93a3] hover:border-[#d99ba5]/40 hover:text-[#f5f0eb]"
                      : "border-[#1c171e]/10 bg-white/75 text-[#6e6370] hover:border-[#b86b77]/40 hover:text-[#1c171e]"
                }`}
              >
                {f}{" "}
                <span className="font-mono-meta text-[10px] opacity-65">({count(f)})</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div key={filter} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              dark={dark}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </section>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </>
  );
}
