import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FiSun, FiMoon, FiX, FiMenu, FiGithub, FiInstagram, FiLinkedin, FiFileText } from "react-icons/fi";
import { useTheme, PALETTES } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { navLinks } from "../data/navLinks";
import { NavBadge } from "./shared/NavBadge";

const desktopLinks = ["About", "Experience", "Skills", "Projects", "Contact"] as const;

export function Navbar({ onOpenResume }: { onOpenResume?: () => void }) {
  const { dark, toggle, palette, cyclePalette } = useTheme();
  const activePalette = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navAreaRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const sections = navLinks.map((l) => l.toLowerCase());
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 150) current = id;
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (
        open &&
        navAreaRef.current &&
        !navAreaRef.current.contains(e.target as Node) &&
        drawerRef.current &&
        !drawerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const socialLinks = [
    { icon: <FiGithub />, href: "https://github.com/cyizzievielle", label: "GitHub" },
    { icon: <FiInstagram />, href: "https://instagram.com/cisalvrk", label: "Instagram" },
    { icon: <FiLinkedin />, href: "https://www.linkedin.com/in/cisa-livia-virnandyka", label: "LinkedIn" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-3.5 transition-all duration-500">
        <nav
          className={`mx-auto flex items-center justify-between rounded-full border px-4 sm:px-5 transition-all duration-500 backdrop-blur-xl ${
            scrolled
              ? dark
                ? "max-w-4xl border-white/[0.1] bg-[#120f18]/85 py-2 shadow-[0_14px_45px_rgba(0,0,0,0.45)]"
                : "max-w-4xl border-[#1c171e]/[0.09] bg-white/85 py-2 shadow-[0_14px_45px_rgba(28,23,30,0.06)]"
              : "max-w-6xl border-transparent bg-transparent py-2.5"
          }`}
        >
          {/* Editorial Brand Mark */}
          <a
            href="#"
            className={`font-serif-display text-2xl italic font-semibold tracking-tight transition-colors duration-300 ${
              dark ? "text-[#f5f0eb] hover:text-white" : "text-[#1c171e]"
            }`}
          >
            Cisa<span className="accent-text">.</span>
          </a>

          {/* Clean 5-Item Desktop Navigation */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {desktopLinks.map((link) => {
              const isActive = activeSection === link.toLowerCase();
              return (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? dark
                        ? "text-[#f5f0eb]"
                        : "text-[#1c171e]"
                      : `${muted} hover:text-[#1c171e] dark:hover:text-[#f5f0eb]`
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 -z-10 rounded-full border ${
                        dark
                          ? "border-white/10 bg-white/[0.07]"
                          : "border-[#1c171e]/10 bg-[#1c171e]/[0.05]"
                      }`}
                    />
                  )}
                  {t.nav[link]}
                </a>
              );
            })}
          </div>

          {/* Right: Single Unified Utility Capsule + 1 Clean Resume Button */}
          <div ref={navAreaRef} className="relative flex items-center gap-2">
            {/* Unified Utility Capsule (Language · Palette · Theme) */}
            <div
              className={`flex items-center rounded-full border p-0.5 ${
                dark
                  ? "border-white/[0.1] bg-white/[0.03]"
                  : "border-[#1c171e]/[0.09] bg-white/80"
              }`}
            >
              <button
                onClick={toggleLang}
                title="Switch language (ID / EN)"
                className={`flex h-8 items-center justify-center rounded-full px-2.5 font-mono-meta text-[10px] font-semibold tracking-wider transition-colors ${
                  dark
                    ? "text-[#9e93a3] hover:bg-white/[0.07] hover:text-[#f5f0eb]"
                    : "text-[#6e6370] hover:bg-[#1c171e]/[0.05] hover:text-[#1c171e]"
                }`}
              >
                {lang.toUpperCase()}
              </button>

              <span className={`h-3.5 w-px ${dark ? "bg-white/10" : "bg-[#1c171e]/10"}`} />

              <button
                onClick={cyclePalette}
                title={`Palette: ${activePalette.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95"
              >
                <span
                  className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30"
                  style={{ background: activePalette.swatch }}
                />
                <span className="sr-only">Switch palette</span>
              </button>

              <span className={`h-3.5 w-px ${dark ? "bg-white/10" : "bg-[#1c171e]/10"}`} />

              <button
                onClick={toggle}
                title={dark ? "Light mode" : "Dark mode"}
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  dark
                    ? "text-[#d99ba5] hover:bg-white/[0.07]"
                    : "text-[#6e6370] hover:bg-[#1c171e]/[0.05] hover:text-[#1c171e]"
                }`}
              >
                {dark ? <FiSun className="h-3.5 w-3.5" /> : <FiMoon className="h-3.5 w-3.5" />}
                <span className="sr-only">Toggle theme</span>
              </button>
            </div>

            {/* Primary Compact Resume CTA (Desktop) */}
            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className={`hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                  dark
                    ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[#d99ba5]"
                    : "bg-[#1c171e] text-[#faf8f5] hover:bg-[#b86b77]"
                }`}
              >
                <FiFileText className="h-3.5 w-3.5" />
                <span>{t.nav.resume}</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen((prev) => !prev)}
              title={open ? "Close menu" : "Open menu"}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border lg:hidden transition-colors ${
                dark
                  ? "border-white/10 bg-white/[0.04] text-[#f5f0eb]"
                  : "border-[#1c171e]/10 bg-white/80 text-[#1c171e]"
              }`}
            >
              {open ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Backdrop */}
      <div
        onPointerDown={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Drawer */}
      <aside
        ref={drawerRef}
        onPointerDown={(e) => e.stopPropagation()}
        className={`fixed right-0 top-0 z-50 flex h-full w-[min(82vw,320px)] flex-col border-l transition-transform duration-300 ease-out lg:hidden ${
          dark ? "border-white/10 bg-[#0f0c14]" : "border-[#1c171e]/10 bg-[#faf8f5]"
        } ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div
          className={`flex items-center justify-between border-b px-6 py-5 ${
            dark ? "border-white/10" : "border-[#1c171e]/10"
          }`}
        >
          <span className="font-serif-display text-2xl italic font-semibold">
            Cisa<span className="accent-text">.</span>
          </span>
          <button
            onClick={() => setOpen(false)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${
              dark ? "border-white/10 text-[#f5f0eb]" : "border-[#1c171e]/10 text-[#1c171e]"
            }`}
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        <nav className="mt-4 flex-1 overflow-y-auto px-4 pb-4">
          <p className={`mb-2 px-3 font-mono-meta text-[10px] uppercase tracking-[0.22em] ${muted}`}>
            {t.nav.navigation}
          </p>
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.toLowerCase();
              return (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? dark
                        ? "bg-white/[0.08] text-[#f5f0eb]"
                        : "bg-[#1c171e]/[0.06] text-[#1c171e]"
                      : `${muted} hover:text-[#1c171e] dark:hover:text-[#f5f0eb]`
                  }`}
                >
                  <span className="text-base opacity-80">
                    <NavBadge label={link} iconOnly />
                  </span>
                  <span>{t.nav[link as keyof typeof t.nav] ?? link}</span>
                </a>
              );
            })}

            {onOpenResume && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenResume();
                }}
                className={`mt-3 flex items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold transition ${
                  dark
                    ? "bg-[#f5f0eb] text-[#0b090e]"
                    : "bg-[#1c171e] text-[#faf8f5]"
                }`}
              >
                <FiFileText className="h-3.5 w-3.5" />
                <span>{t.nav.resume}</span>
              </button>
            )}
          </div>
        </nav>

        <div
          className={`border-t px-6 py-5 ${
            dark ? "border-white/10" : "border-[#1c171e]/10"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-sm transition hover:-translate-y-0.5 ${
                    dark
                      ? "border-white/10 text-[#9e93a3] hover:text-[#f5f0eb]"
                      : "border-[#1c171e]/10 text-[#6e6370] hover:text-[#1c171e]"
                  }`}
                >
                  {icon}
                </a>
              ))}
            </div>
            <button
              onClick={toggle}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${
                dark ? "border-white/10 text-[#d99ba5]" : "border-[#1c171e]/10 text-[#6e6370]"
              }`}
            >
              {dark ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
