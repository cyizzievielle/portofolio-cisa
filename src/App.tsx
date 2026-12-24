import { useEffect, useState } from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { useScrollReveal } from "./hooks/useScrollReveal";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { useCursorEffect } from "./hooks/useCursorEffect";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Services } from "./components/Services";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Certificates } from "./components/Certificates";
import { Hobbies } from "./components/Hobbies";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { SectionDivider } from "./components/ui/SectionDivider";
import { FiArrowUp } from "react-icons/fi";

function Portfolio() {
  const { dark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  useScrollReveal();
  useScrollSpy();
  useCursorEffect();

  useEffect(() => {
    const bar = document.getElementById("scrollProgress");
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
        dark ? "bg-[#0b090e] text-[#f5f0eb]" : "bg-[#faf8f5] text-[#1c171e]"
      }`}
    >
      <div id="scrollProgress" />
      <div className="noise-overlay" aria-hidden="true" />

      {/* Minimalist Editorial Intro Loader */}
      {loading && (
        <div
          className={`fixed inset-0 z-[9999] grid place-items-center transition-opacity duration-500 ${
            dark ? "bg-[#0b090e]" : "bg-[#faf8f5]"
          }`}
        >
          <div className="flex flex-col items-center gap-4">
            <span className="font-serif-display text-4xl italic tracking-wide text-[#b86b77] dark:text-[#d99ba5] animate-fade-up">
              Cisa.
            </span>
            <div className="h-[1px] w-24 overflow-hidden bg-[#b86b77]/20">
              <div className="h-full w-1/2 bg-gradient-to-r from-[#b86b77] to-[#8b6b8f] animate-gradient-x" />
            </div>
          </div>
        </div>
      )}

      {/* Ambient Atmospheric Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className={`absolute -left-24 -top-24 h-[34rem] w-[34rem] rounded-full blur-[120px] animate-aura ${
            dark ? "bg-[#b86b77]/12" : "bg-[#d99ba5]/18"
          }`}
        />
        <div
          className={`absolute -right-24 top-1/3 h-[30rem] w-[30rem] rounded-full blur-[120px] animate-aura [animation-delay:4s] ${
            dark ? "bg-[#8b6b8f]/14" : "bg-[#c8b6d4]/22"
          }`}
        />
        <div
          className={`absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full blur-[110px] animate-aura [animation-delay:8s] ${
            dark ? "bg-[#6b5b7b]/10" : "bg-[#e7d5c8]/25"
          }`}
        />
      </div>

      <Navbar />

      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Education />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Services />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Certificates />
        <SectionDivider />
        <Hobbies />
        <SectionDivider />
        <Contact />
      </main>

      <Footer />

      {/* Ethereal Fairy Custom Cursor */}
      <div id="cursorFairy" className="cursor-fairy" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
          <path d="M12 1.5l2.1 7.4 7.4 2.1-7.4 2.1L12 20.5l-2.1-7.4-7.4-2.1 7.4-2.1L12 1.5z" />
        </svg>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 left-6 z-50 grid h-11 w-11 place-items-center rounded-full border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 active:scale-95 ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        } ${
          dark
            ? "border-white/10 bg-[#15111b]/80 text-[#f5f0eb] hover:border-[#d99ba5]/50 hover:text-[#d99ba5]"
            : "border-[#1c171e]/10 bg-white/85 text-[#1c171e] shadow-sm hover:border-[#b86b77]/50 hover:text-[#b86b77]"
        }`}
      >
        <FiArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  );
}
