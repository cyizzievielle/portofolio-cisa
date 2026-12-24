import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiDownload, FiX, FiMail, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { projects } from "../../data/projects";
import { skillGroups } from "../../data/skills";
import { certificates } from "../../data/certificates";
import { ArrowUpRightIcon } from "./CustomIcons";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function ResumeModal({ open, onClose }: Props) {
  const { dark } = useTheme();
  const { lang, t } = useLanguage();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";
  const pdfFile =
    lang === "id"
      ? "/CV-Cisa-Livia-Virnandyka-ID.pdf"
      : "/CV-Cisa-Livia-Virnandyka.pdf";
  const pdfName =
    lang === "id"
      ? "CV-Cisa-Livia-Virnandyka-ID.pdf"
      : "CV-Cisa-Livia-Virnandyka.pdf";

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleOpenPdf = () => {
    window.open(pdfFile, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="resume-print-overlay fixed inset-0 z-[9999] flex overflow-y-auto bg-black/75 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`resume-print-sheet relative my-auto mx-auto w-full max-w-4xl overflow-hidden rounded-[28px] border shadow-2xl ${
              dark
                ? "border-white/10 bg-[#120e17] text-[#f5f0eb]"
                : "border-[#1c171e]/10 bg-white text-[#1c171e]"
            }`}
          >
            {/* Top Action Bar (hidden when printing) */}
            <div
              className={`no-print flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-8 ${
                dark ? "border-white/10 bg-[#16111d]" : "border-[#1c171e]/10 bg-[#faf8f5]"
              }`}
            >
              <div>
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.24em] text-[#b86b77] dark:text-[#d99ba5]">
                  {t.resume.badge}
                </span>
                <p className={`mt-0.5 text-xs ${muted}`}>
                  Cisa Livia Virnandyka — A4 Printable Preview
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={pdfFile}
                  download={pdfName}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition hover:-translate-y-0.5 active:scale-95 ${
                    dark
                      ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[#d99ba5]"
                      : "bg-[#1c171e] text-[#faf8f5] hover:bg-[#b86b77]"
                  }`}
                >
                  <FiDownload className="h-3.5 w-3.5" />
                  <span>{t.resume.download}</span>
                </a>

                <button
                  type="button"
                  onClick={handleOpenPdf}
                  className={`hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition hover:-translate-y-0.5 ${
                    dark
                      ? "border-white/10 bg-white/[0.04] text-[#9e93a3] hover:text-[#f5f0eb]"
                      : "border-[#1c171e]/10 bg-white text-[#6e6370] hover:text-[#1c171e]"
                  }`}
                >
                  Open PDF
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.resume.close}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border transition hover:rotate-90 ${
                    dark
                      ? "border-white/10 bg-white/[0.04] text-[#f5f0eb]"
                      : "border-[#1c171e]/10 bg-white text-[#1c171e]"
                  }`}
                >
                  <FiX className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Content Body */}
            <div className="space-y-7 p-6 sm:p-10">
              {/* Header */}
              <div
                className={`flex flex-col justify-between gap-5 border-b pb-6 sm:flex-row sm:items-center ${
                  dark ? "border-white/10" : "border-[#1c171e]/10"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#b86b77]/25">
                    <img
                      src="/profile.jpg"
                      alt="Cisa Livia Virnandyka"
                      className="h-full w-full object-cover object-[50%_58%]"
                    />
                  </div>
                  <div>
                    <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight leading-none">
                      Cisa Livia Virnandyka
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#b86b77] dark:text-[#d99ba5]">
                      {t.resume.subtitle}
                    </p>
                  </div>
                </div>

                <div className={`flex flex-col gap-1.5 text-xs ${muted}`}>
                  <span className="inline-flex items-center gap-2">
                    <FiMapPin className="h-3.5 w-3.5 text-[#b86b77] dark:text-[#d99ba5]" />
                    Palembang, Indonesia
                  </span>
                  <a
                    href="mailto:cisalivia@gmail.com"
                    className="inline-flex items-center gap-2 hover:text-[#b86b77] dark:hover:text-[#d99ba5]"
                  >
                    <FiMail className="h-3.5 w-3.5 text-[#b86b77] dark:text-[#d99ba5]" />
                    cisalivia@gmail.com
                  </a>
                  <a
                    href="https://littlethingsbycisa.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono-meta text-[11px] accent-text hover:underline"
                  >
                    littlethingsbycisa.tech <ArrowUpRightIcon size={11} />
                  </a>
                  <div className="flex items-center gap-3 pt-0.5">
                    <a
                      href="https://github.com/cyizzievielle"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#b86b77] dark:hover:text-[#d99ba5]"
                    >
                      <FaGithub className="h-3.5 w-3.5" /> cyizzievielle
                    </a>
                    <a
                      href="https://www.linkedin.com/in/cisa-livia-virnandyka"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#b86b77] dark:hover:text-[#d99ba5]"
                    >
                      <FaLinkedinIn className="h-3.5 w-3.5" /> LinkedIn
                    </a>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
                  {t.resume.summaryTitle}
                </h3>
                <p className={`mt-2.5 text-sm leading-relaxed ${muted}`}>
                  {t.resume.summaryText}
                </p>
              </div>

              {/* 2-Column Grid: Education + Experience */}
              <div className="grid gap-7 md:grid-cols-2">
                <div>
                  <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
                    {t.resume.educationTitle}
                  </h3>
                  <div className="mt-3 space-y-4">
                    {t.education.items.map((edu) => (
                      <div key={edu.school}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="text-sm font-bold">{edu.school}</h4>
                          <span className={`font-mono-meta text-[10px] ${muted}`}>
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-[#b86b77] dark:text-[#d99ba5]">
                          {edu.major}
                        </p>
                        <p className={`mt-1 text-xs leading-relaxed ${muted}`}>{edu.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
                    {t.resume.experienceTitle}
                  </h3>
                  <div className="mt-3 space-y-4">
                    {t.experience.items.map((exp) => (
                      <div key={exp.title}>
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="text-sm font-bold">{exp.title}</h4>
                          <span className={`font-mono-meta text-[10px] ${muted}`}>
                            {exp.role}
                          </span>
                        </div>
                        <p className={`mt-1 text-xs leading-relaxed ${muted}`}>{exp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Selected Projects */}
              <div>
                <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
                  {t.resume.projectsTitle}
                </h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {projects.slice(0, 6).map((p) => (
                    <div
                      key={p.title}
                      className={`rounded-2xl border p-3.5 ${
                        dark
                          ? "border-white/[0.08] bg-white/[0.02]"
                          : "border-[#1c171e]/[0.08] bg-[#faf8f5]/70"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-bold">{p.title}</h4>
                        {p.live && (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-0.5 font-mono-meta text-[10px] text-[#b86b77] dark:text-[#d99ba5] hover:underline"
                          >
                            Live <ArrowUpRightIcon size={11} />
                          </a>
                        )}
                      </div>
                      <p className={`mt-1 line-clamp-2 text-xs leading-relaxed ${muted}`}>
                        {p.desc}
                      </p>
                      <p className="mt-2 font-mono-meta text-[10px] opacity-70">
                        {p.tech.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills & Certificates */}
              <div className="grid gap-7 md:grid-cols-2">
                <div>
                  <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
                    {t.resume.skillsTitle}
                  </h3>
                  <div className="mt-3 space-y-2.5 text-xs">
                    {skillGroups.map((g) => (
                      <p key={g.title} className="leading-relaxed">
                        <span className="font-semibold">{g.title}: </span>
                        <span className={muted}>{g.items.map((i) => i.name).join(", ")}</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
                    {t.resume.certsTitle}
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs">
                    {certificates.map((c) => (
                      <li key={c.title}>
                        <span className="font-semibold">{c.title}</span>
                        <p className={`mt-0.5 leading-relaxed ${muted}`}>{c.desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
