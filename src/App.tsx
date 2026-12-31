import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";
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
import { FairyCanvas } from "./components/ui/FairyCanvas";
import { EditorialMarquee } from "./components/ui/EditorialMarquee";
import { ScrollProgressBar } from "./components/ui/MotionPrimitives";
import { ResumeModal } from "./components/ui/ResumeModal";
import { IntroLoader } from "./components/ui/IntroLoader";
import { FiArrowUp } from "react-icons/fi";

function Portfolio() {
  const { dark } = useTheme();
  const [loading, setLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const { scrollY } = useScroll();
  const auraY1 = useTransform(scrollY, [0, 2400], [0, -240]);
  const auraY2 = useTransform(scrollY, [0, 2400], [0, 180]);
  const auraY3 = useTransform(scrollY, [0, 2400], [0, -140]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  useScrollReveal();
  useScrollSpy();
  useCursorEffect();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${dark ? "bg-[#0b090e] text-[#f5f0eb]" : "bg-[#faf8f5] text-[#1c171e]"
        }`}
    >
      <ScrollProgressBar />
      <div className="noise-overlay" aria-hidden="true" />
      <FairyCanvas />

      {/* Editorial Fairy Intro Loader */}
      <IntroLoader loading={loading} />

      {/* Parallax Ambient Atmospheric Background */}
      {/* Parallax Ambient Atmospheric Background + Architectural Grid */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-architectural-grid absolute inset-0" />
        <motion.div
          style={{ y: auraY1, backgroundColor: "var(--glow)" }}
          className="absolute -left-24 -top-24 h-[34rem] w-[34rem] blur-[125px] animate-aura opacity-80"
        />
        <motion.div
          style={{ y: auraY2, backgroundColor: "var(--accent-2)" }}
          className="absolute -right-24 top-1/3 h-[28rem] w-[28rem] blur-[135px] animate-aura [animation-delay:4s] opacity-[0.16]"
        />
        <motion.div
          style={{ y: auraY3, backgroundColor: "var(--accent)" }}
          className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] blur-[125px] animate-aura [animation-delay:8s] opacity-[0.14]"
        />
      </div>

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="relative z-10">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <EditorialMarquee />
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

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Ethereal Fairy Custom Cursor */}
      <div id="cursorFairy" className="cursor-fairy" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
          <path d="M12 1.5l2.1 7.4 7.4 2.1-7.4 2.1L12 20.5l-2.1-7.4-7.4-2.1 7.4-2.1L12 1.5z" />
        </svg>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        initial={false}
        animate={{ opacity: showTop ? 1 : 0, y: showTop ? 0 : 18, scale: showTop ? 1 : 0.85 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        whileHover={{ y: -3, scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className={`fixed bottom-6 left-6 z-50 grid h-11 w-11 place-items-center rounded-full border backdrop-blur-xl ${showTop ? "pointer-events-auto" : "pointer-events-none"
          } ${dark
            ? "border-white/10 bg-[#15111b]/80 text-[#f5f0eb] hover:border-[#d99ba5]/50 hover:text-[#d99ba5]"
            : "border-[#1c171e]/10 bg-white/85 text-[#1c171e] shadow-sm hover:border-[#b86b77]/50 hover:text-[#b86b77]"
          }`}
      >
        <FiArrowUp className="h-4 w-4" />
      </motion.button>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Portfolio />
      </LanguageProvider>
    </ThemeProvider>
  );
}
