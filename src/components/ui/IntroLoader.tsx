import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import { SparkleIcon } from "./CustomIcons";

const WORDS = ["Websites", "Systems", "Bots", "Craft"];

export function IntroLoader({ loading }: { loading: boolean }) {
  const { dark } = useTheme();
  const [progress, setProgress] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    if (!loading) {
      setProgress(100);
      return;
    }

    const start = performance.now();
    const duration = 1250;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(Math.round(eased * 100));
      if (elapsed < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    const wordTimer = setInterval(() => {
      setWordIdx((i) => (i + 1) % WORDS.length);
    }, 310);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(wordTimer);
    };
  }, [loading]);

  const panelBg = dark ? "bg-[#08070c]" : "bg-[#faf8f5]";
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.72 } }}
          className="fixed inset-0 z-[9999] overflow-hidden select-none"
        >
          {/* Split Curtain Top & Bottom Panels */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%", transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] } }}
            className={`absolute inset-x-0 top-0 h-1/2 border-b ${panelBg} ${
              dark ? "border-white/[0.08]" : "border-[#1c171e]/[0.08]"
            }`}
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "100%", transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] } }}
            className={`absolute inset-x-0 bottom-0 h-1/2 border-t ${panelBg} ${
              dark ? "border-white/[0.08]" : "border-[#1c171e]/[0.08]"
            }`}
          />

          {/* Centerpiece Stage */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.94,
              transition: { duration: 0.35, ease: "easeOut" },
            }}
            className={`relative z-10 grid h-full w-full place-items-center px-6 ${
              dark ? "text-[#f5f0eb]" : "text-[#1c171e]"
            }`}
          >
            {/* Architectural Grid + Liquid Morphing Aura */}
            <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-85" />
            <div
              style={{ backgroundColor: "var(--glow)" }}
              className="pointer-events-none absolute h-96 w-96 blur-[120px] animate-morph opacity-70"
            />

            {/* Giant Watermark Counter behind centerpiece */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute font-serif-display text-[150px] sm:text-[220px] italic font-medium leading-none tabular-nums tracking-tighter ${
                dark ? "text-white/[0.03]" : "text-[#1c171e]/[0.035]"
              }`}
            >
              {String(progress).padStart(2, "0")}
            </span>

            {/* Corner Studio Metadata */}
            <div className={`absolute left-6 top-6 font-mono-meta text-[10px] uppercase tracking-[0.25em] ${muted}`}>
              Palembang · ID
            </div>
            <div className={`absolute right-6 top-6 font-mono-meta text-[10px] uppercase tracking-[0.25em] ${muted}`}>
              Portfolio · 2026
            </div>

            {/* Central Creative Emblem */}
            <div className="relative flex w-full max-w-xs flex-col items-center text-center">
              {/* Dual Orbital Rings + Sparkle Core */}
              <div className="relative mb-6 grid h-20 w-20 place-items-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  className={`absolute inset-0 rounded-full border border-dashed ${
                    dark ? "border-white/20" : "border-[#1c171e]/20"
                  }`}
                >
                  <span
                    style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 12px var(--glow)" }}
                    className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full"
                  />
                </motion.div>

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  className={`absolute inset-2.5 rounded-full border ${
                    dark ? "border-white/10" : "border-[#1c171e]/10"
                  }`}
                >
                  <span
                    style={{ backgroundColor: "var(--accent-2)" }}
                    className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full"
                  />
                </motion.div>

                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className={`grid h-11 w-11 place-items-center rounded-2xl border backdrop-blur-xl accent-text ${
                    dark
                      ? "border-white/15 bg-white/[0.04]"
                      : "border-[#1c171e]/15 bg-white/75"
                  }`}
                >
                  <SparkleIcon size={20} />
                </motion.div>
              </div>

              {/* Wordmark */}
              <h2 className="font-serif-display text-5xl sm:text-6xl italic font-medium tracking-tight leading-none">
                Cisa<span className="accent-gradient-text animate-gradient-x">.</span>
              </h2>

              {/* Kinetic Word Ticker */}
              <div className="mt-3 flex h-6 items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.24em]">
                <span className={muted}>Crafting</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={WORDS[wordIdx]}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="font-semibold accent-text"
                  >
                    {WORDS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Progress Bar */}
              <div className="mt-7 w-full">
                <div
                  className={`h-[2px] w-full overflow-hidden rounded-full ${
                    dark ? "bg-white/10" : "bg-[#1c171e]/10"
                  }`}
                >
                  <motion.div
                    style={{
                      width: `${progress}%`,
                      background: "linear-gradient(90deg, var(--accent), #e7c9a9, var(--accent-2))",
                      boxShadow: "0 0 14px var(--glow)",
                    }}
                    transition={{ ease: "easeOut", duration: 0.1 }}
                    className="h-full rounded-full"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between font-mono-meta text-[10px] tracking-widest">
                  <span className={muted}>littlethingsbycisa.tech</span>
                  <span className="tabular-nums accent-text">{progress}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
