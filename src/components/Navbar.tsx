import { useState, useEffect, useRef } from "react";
import { FiSun, FiMoon, FiX, FiMenu, FiGithub, FiInstagram, FiLinkedin, FiFileText } from "react-icons/fi";
import { useTheme, PALETTES } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { navLinks } from "../data/navLinks";
import { NavBadge } from "./shared/NavBadge";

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
        if (el && window.scrollY >= el.offsetTop - 140) current = id;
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
      <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 transition-all duration-500">
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 transition-all duration-500 backdrop-blur-xl ${
            scrolled
              ? dark
                ? "max-w-4xl border-white/10 bg-[#14101a]/85 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
                : "max-w-4xl border-[#1c171e]/10 bg-white/85 py-2.5 shadow-[0_12px_40px_rgba(28,23,30,0.06)]"
              : dark
                ? "border-transparent bg-transparent py-3"
                : "border-transparent bg-transparent py-3"
          }`}
        >
          {/* Editorial Brand Mark */}
          <a
            href="#"
            className={`font-serif-display text-2xl italic font-semibold tracking-tight transition-colors duration-300 ${
              dark ? "text-[#f5f0eb] hover:text-[#d99ba5]" : "text-[#1c171e] hover:text-[#b86b77]"
            }`}
          >
            Cisa<span className="text-[#b86b77] dark:text-[#d99ba5]">.</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.toLowerCase();
              return (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-300 ${
                    isActive
                      ? dark
                        ? "bg-white/[0.07] text-[#f5f0eb]"
                        : "bg-[#1c171e]/[0.06] text-[#1c171e]"
                      : `${muted} hover:text-[#b86b77] dark:hover:text-[#d99ba5]`
                  }`}
                >
                  {t.nav[link as keyof typeof t.nav] ?? link}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#b86b77] dark:bg-[#d99ba5]" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Controls */}
          <div ref={navAreaRef} className="relative flex items-center gap-2">
            {/* Language Switcher (ID / EN) */}
            <button
              onClick={toggleLang}
              title="Switch language (ID / EN)"
              className={`inline-flex h-9 items-center gap-1 rounded-full border px-2.5 font-mono-meta text-[11px] font-semibold tracking-wider transition-all duration-300 hover:-translate-y-0.5 ${
                dark
                  ? "border-white/10 bg-white/[0.04] text-[#f5f0eb] hover:border-[#d99ba5]/40"
                  : "border-[#1c171e]/10 bg-white/80 text-[#1c171e] hover:border-[#b86b77]/40"
              }`}
            >
              <span className={lang === "id" ? "text-[#b86b77] dark:text-[#d99ba5]" : "opacity-45"}>
                ID
              </span>
              <span className="opacity-30">/</span>
              <span className={lang === "en" ? "text-[#b86b77] dark:text-[#d99ba5]" : "opacity-45"}>
                EN
              </span>
            </button>

            {/* Quick Resume Button (Desktop) */}
            {onOpenResume && (
              <button
                onClick={onOpenResume}
                title={t.nav.resume}
                className={`hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                  dark
                    ? "border-[#d99ba5]/30 bg-[#d99ba5]/10 text-[#f5f0eb] hover:bg-[#d99ba5] hover:text-[#0b090e]"
                    : "border-[#b86b77]/30 bg-[#b86b77]/10 text-[#1c171e] hover:bg-[#1c171e] hover:text-white"
                }`}
              >
                <FiFileText className="h-3.5 w-3.5" />
                <span>{t.nav.resume}</span>
              </button>
            )}

            {/* Palette Switcher Orb */}
            <button
              onClick={cyclePalette}
              title={`Theme Palette: ${activePalette.name} (click to switch)`}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 active:scale-95 ${
                dark
                  ? "border-white/10 bg-white/[0.04] hover:border-white/25"
                  : "border-[#1c171e]/10 bg-white/80 hover:border-[#1c171e]/25"
              }`}
            >
              <span
                className="h-4 w-4 rounded-full shadow-sm ring-2 ring-white/25 transition-transform duration-500"
                style={{ background: activePalette.swatch }}
              />
              <span className="sr-only">Switch accent palette</span>
            </button>

            <button
              onClick={toggle}
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                dark
                  ? "border-white/10 bg-white/[0.04] text-[#d99ba5] hover:border-[#d99ba5]/40"
                  : "border-[#1c171e]/10 bg-white/80 text-[#6e6370] hover:border-[#b86b77]/40 hover:text-[#b86b77]"
              }`}
            >
              {dark ? (
                <FiSun className="h-4 w-4 transition-transform duration-500 hover:rotate-90" />
              ) : (
                <FiMoon className="h-4 w-4 transition-transform duration-500 hover:-rotate-12" />
              )}
              <span className="sr-only">Toggle theme</span>
            </button>

            <button
              onClick={() => setOpen((prev) => !prev)}
              title={open ? "Close menu" : "Open menu"}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border lg:hidden transition-all duration-300 ${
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
            Cisa<span className="text-[#b86b77] dark:text-[#d99ba5]">.</span>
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
                        ? "bg-white/[0.08] text-[#d99ba5]"
                        : "bg-[#b86b77]/10 text-[#b86b77]"
                      : `${muted} hover:text-[#b86b77]`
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
                className={`mt-2 flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm font-semibold transition ${
                  dark
                    ? "border-[#d99ba5]/30 bg-[#d99ba5]/10 text-[#d99ba5]"
                    : "border-[#b86b77]/30 bg-[#b86b77]/10 text-[#b86b77]"
                }`}
              >
                <FiFileText className="h-4 w-4" />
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
                      ? "border-white/10 text-[#9e93a3] hover:text-[#d99ba5]"
                      : "border-[#1c171e]/10 text-[#6e6370] hover:text-[#b86b77]"
                  }`}
                >
                  {icon}
                </a>
              ))}
            </div>
            {/* Palette Switcher Orb */}
            <button
              onClick={cyclePalette}
              title={`Theme Palette: ${activePalette.name} (click to switch)`}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 active:scale-95 ${
                dark
                  ? "border-white/10 bg-white/[0.04] hover:border-white/25"
                  : "border-[#1c171e]/10 bg-white/80 hover:border-[#1c171e]/25"
              }`}
            >
              <span
                className="h-4 w-4 rounded-full shadow-sm ring-2 ring-white/25 transition-transform duration-500"
                style={{ background: activePalette.swatch }}
              />
              <span className="sr-only">Switch accent palette</span>
            </button>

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
