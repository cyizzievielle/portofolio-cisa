import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import type { Project } from "../../data/projects";
import { ArrowUpRightIcon, CustomIcon, ZoomIcon } from "./CustomIcons";
import { FiX } from "react-icons/fi";

type Props = {
  project: Project;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: Props) {
  const { dark } = useTheme();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const imageList =
    project.images && project.images.length > 0
      ? project.images
      : project.image
      ? [project.image]
      : [];

  const [activeImage, setActiveImage] = useState<string | undefined>(imageList[0]);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (isZoomed) setIsZoomed(false);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isZoomed, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[9999] flex overflow-y-auto bg-black/75 p-3 sm:p-6 backdrop-blur-md"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`animate-modal-in relative my-auto mx-auto w-full max-w-4xl rounded-[28px] border p-5 sm:p-8 shadow-2xl ${
            dark
              ? "border-white/10 bg-[#120e17] text-[#f5f0eb]"
              : "border-[#1c171e]/10 bg-[#faf8f5] text-[#1c171e]"
          }`}
        >
          {/* Header */}
          <div className="mb-6 flex items-start justify-between gap-4 pr-12">
            <div>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.24em] text-[#b86b77] dark:text-[#d99ba5]">
                {project.category} · {project.year}
              </span>
              <h2 className="mt-1 font-serif-display text-3xl sm:text-5xl font-medium tracking-tight">
                {project.title}
              </h2>
            </div>

            <button
              onClick={onClose}
              aria-label="Close project detail"
              className={`absolute right-5 top-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 hover:rotate-90 ${
                dark
                  ? "border-white/10 bg-white/[0.05] text-[#f5f0eb] hover:border-[#d99ba5]/40"
                  : "border-[#1c171e]/10 bg-white text-[#1c171e] hover:border-[#b86b77]/40"
              }`}
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>

          {/* Preview Banner */}
          <div
            onClick={() => activeImage && setIsZoomed(true)}
            className={`group relative flex aspect-[16/9] max-h-[420px] w-full items-center justify-center overflow-hidden rounded-[20px] border ${
              activeImage ? "cursor-zoom-in bg-[#0b090e]" : `bg-gradient-to-br ${project.accent}`
            } ${dark ? "border-white/10" : "border-[#1c171e]/10"}`}
          >
            {activeImage ? (
              <>
                <img
                  src={activeImage}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-contain p-1 transition duration-500 group-hover:scale-[1.01]"
                />
                <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <ZoomIcon size={13} />
                  <span>Enlarge screenshot</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center text-white">
                <div className="grid h-16 w-16 place-items-center rounded-2xl border border-white/25 bg-white/15 backdrop-blur-md animate-float">
                  <CustomIcon name={project.icon} size={30} />
                </div>
                <p className="mt-4 font-serif-display text-3xl italic">{project.title}</p>
                {project.live && (
                  <p className="mt-1 font-mono-meta text-xs tracking-wider text-white/80">
                    {project.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Gallery Thumbnails */}
          {imageList.length > 1 && (
            <div className="mt-4">
              <span className="mb-2 block font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[#b86b77] dark:text-[#d99ba5]">
                Gallery ({imageList.length})
              </span>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {imageList.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(img)}
                    className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border transition-all ${
                      activeImage === img
                        ? "border-[#b86b77] dark:border-[#d99ba5] opacity-100 ring-2 ring-[#b86b77]/30"
                        : "border-white/10 opacity-55 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`Screenshot ${idx + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Split Body */}
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="space-y-7">
              <div>
                <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
                  Overview
                </h3>
                <p className={`mt-3 text-sm sm:text-base leading-relaxed ${muted}`}>
                  {project.desc}
                </p>
              </div>

              {project.features.length > 0 && (
                <div>
                  <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
                    Key Highlights
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {project.features.map((feature) => (
                      <li
                        key={feature.title}
                        className={`flex items-start gap-3.5 rounded-2xl border p-3.5 ${
                          dark
                            ? "border-white/[0.06] bg-white/[0.02]"
                            : "border-[#1c171e]/[0.06] bg-white/75"
                        }`}
                      >
                        <span
                          className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl border ${
                            dark
                              ? "border-white/10 bg-white/[0.04] text-[#d99ba5]"
                              : "border-[#1c171e]/10 bg-[#faf8f5] text-[#b86b77]"
                          }`}
                        >
                          <CustomIcon name={feature.icon} size={15} />
                        </span>
                        <div>
                          <p className="text-sm font-semibold">{feature.title}</p>
                          {feature.detail && (
                            <p className={`mt-0.5 text-xs leading-relaxed ${muted}`}>
                              {feature.detail}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside
              className={`space-y-6 rounded-[22px] border p-5 ${
                dark
                  ? "border-white/[0.08] bg-white/[0.03]"
                  : "border-[#1c171e]/[0.08] bg-white"
              }`}
            >
              <div
                className={`grid grid-cols-2 gap-4 border-b pb-5 ${
                  dark ? "border-white/[0.08]" : "border-[#1c171e]/[0.08]"
                }`}
              >
                <div>
                  <span className={`font-mono-meta text-[10px] uppercase tracking-wider ${muted}`}>
                    Type
                  </span>
                  <p className="mt-1 text-xs font-semibold">{project.category}</p>
                </div>
                <div>
                  <span className={`font-mono-meta text-[10px] uppercase tracking-wider ${muted}`}>
                    Year
                  </span>
                  <p className="mt-1 text-xs font-semibold">{project.year}</p>
                </div>
                {project.prefix && (
                  <div className="col-span-2 pt-1">
                    <span className={`font-mono-meta text-[10px] uppercase tracking-wider ${muted}`}>
                      Command Prefix
                    </span>
                    <div className="mt-1.5">
                      <span
                        className={`inline-block rounded-lg border px-2.5 py-1 font-mono-meta text-xs ${
                          dark
                            ? "border-[#d99ba5]/25 bg-[#d99ba5]/10 text-[#d99ba5]"
                            : "border-[#b86b77]/25 bg-[#b86b77]/10 text-[#b86b77]"
                        }`}
                      >
                        {project.prefix}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div
                className={`border-b pb-5 ${
                  dark ? "border-white/[0.08]" : "border-[#1c171e]/[0.08]"
                }`}
              >
                <span className={`font-mono-meta text-[10px] uppercase tracking-wider ${muted}`}>
                  Stack
                </span>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-full border px-2.5 py-1 font-mono-meta text-[10px] ${
                        dark
                          ? "border-white/10 bg-white/[0.03] text-[#f5f0eb]"
                          : "border-[#1c171e]/10 bg-[#faf8f5] text-[#1c171e]"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {(project.live || project.github) && (
                <div className="flex flex-col gap-2.5">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold tracking-wide transition hover:-translate-y-0.5 ${
                        dark
                          ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[#d99ba5]"
                          : "bg-[#1c171e] text-[#faf8f5] hover:bg-[#b86b77]"
                      }`}
                    >
                      <span>Visit Live Site</span>
                      <ArrowUpRightIcon size={14} />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 rounded-full border py-3 text-xs font-semibold tracking-wide transition hover:-translate-y-0.5 ${
                        dark
                          ? "border-white/15 text-[#f5f0eb] hover:border-[#d99ba5]/40 hover:text-[#d99ba5]"
                          : "border-[#1c171e]/15 text-[#1c171e] hover:border-[#b86b77]/40 hover:text-[#b86b77]"
                      }`}
                    >
                      <span>Source on GitHub</span>
                      <ArrowUpRightIcon size={14} />
                    </a>
                  )}
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {isZoomed && activeImage && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-[10000] flex cursor-zoom-out items-center justify-center bg-black/90 p-4 backdrop-blur-lg"
        >
          <img
            src={activeImage}
            alt="Full screenshot"
            className="max-h-[92vh] max-w-[95vw] rounded-2xl border border-white/15 object-contain shadow-2xl"
          />
          <button
            onClick={() => setIsZoomed(false)}
            className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
