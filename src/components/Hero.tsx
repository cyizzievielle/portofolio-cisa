import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { useTypingEffect } from "../hooks/useTypingEffect";
import { LiveStatus } from "./ui/LiveStatus";
import { useLanyard } from "../hooks/useLanyard";
import { DISCORD_USER_ID } from "../data/socials";
import { AnimatedStats } from "./ui/AnimatedStats";
import { ArrowUpRightIcon, SparkleIcon } from "./ui/CustomIcons";
import { Tilt3DCard } from "./ui/MotionPrimitives";
import { FiFileText } from "react-icons/fi";

const roles = ["Web Developer", "System Builder", "Bot Creator", "UI Craftsperson"];

export function Hero({ onOpenResume }: { onOpenResume?: () => void }) {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const typedRole = useTypingEffect(roles, 85, 45, 2200);
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  // Scroll-linked Parallax for Hero left & right columns
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -45]), {
    stiffness: 120,
    damping: 22,
  });
  const cardY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -90]), {
    stiffness: 120,
    damping: 22,
  });

  const { data: lanyardData } = useLanyard(DISCORD_USER_ID);
  const status = lanyardData?.discord_status || "offline";

  const statusMeta = {
    online: { color: "bg-emerald-500", label: "Online" },
    idle: { color: "bg-amber-400", label: "Idle" },
    dnd: { color: "bg-rose-500", label: "Focused" },
    offline: { color: "bg-zinc-400", label: "Offline" },
  }[status];

  const EditorialPortrait = (
    <div className="relative mx-auto w-full max-w-[295px] animate-float">
      {/* Subtle Creative Artboard Corner Crosshairs */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-3 -top-3 font-mono-meta text-[11px] leading-none ${muted} opacity-50`}
      >
        +
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-3 -right-3 font-mono-meta text-[11px] leading-none ${muted} opacity-50`}
      >
        +
      </span>

      <Tilt3DCard maxTilt={11}>
        <div
          className={`creative-card relative w-full overflow-hidden rounded-[24px] border p-3.5 backdrop-blur-xl transition-colors duration-300 ${
            dark
              ? "border-white/[0.11] bg-[#13101a]/88 hover:border-[var(--accent)]/50"
              : "border-[#1c171e]/[0.1] bg-white/88 shadow-[0_24px_70px_rgba(28,23,30,0.07)] hover:border-[var(--accent)]/50"
          }`}
        >
          {/* Iridescent top edge highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-70"
          />
          {/* Top editorial bar */}
          <div className="mb-2.5 flex items-center justify-between" style={{ transform: "translateZ(20px)" }}>
            <span className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${muted}`}>
              Palembang, ID
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono-meta text-[9px] ${
                dark ? "border-white/10 text-[#d99ba5]" : "border-[#1c171e]/10 text-[#6e6370]"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.color}`} />
              {statusMeta.label}
            </span>
          </div>

          {/* Portrait frame (1:1) with subtle organic morph on hover */}
          <div
            className="relative mx-auto aspect-square w-full overflow-hidden rounded-[20px] transition-[border-radius] duration-700 ease-out hover:rounded-[34px_18px_34px_18px]"
            style={{ transform: "translateZ(28px)" }}
          >
            <img
              src="/profile.jpg"
              alt="Cisa Livia Virnandyka"
              className="h-full w-full object-cover object-[50%_58%] transition duration-700 hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between text-white">
              <div>
                <p className="font-serif-display text-lg italic leading-tight">Cisa Livia</p>
                <p className="font-mono-meta text-[9px] tracking-widest uppercase text-white/75">
                  Manajemen Informatika
                </p>
              </div>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15 backdrop-blur-md">
                <SparkleIcon size={13} />
              </span>
            </div>
          </div>

          <div style={{ transform: "translateZ(18px)" }}>
            <LiveStatus
              spotify={lanyardData?.spotify || null}
              activities={lanyardData?.activities || []}
            />
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto grid min-h-[calc(100vh-1rem)] max-w-6xl items-center gap-8 px-5 pb-8 pt-20 sm:pt-24 lg:grid-cols-[1.2fr_0.8fr]"
    >
      {/* Left Editorial Column with Parallax & Staggered Framer Motion */}
      <motion.div
        style={{ y: textY }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center lg:text-left"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 backdrop-blur-md ${
            dark
              ? "border-white/10 bg-white/[0.03] accent-text"
              : "border-[#1c171e]/10 bg-white/75 accent-text"
          }`}
        >
          <span
            className="h-1.5 w-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.22em]">
            {t.hero.badge}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="font-creative text-[34px] font-bold leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[54px] xl:text-[62px]"
        >
          {t.hero.greeting}{" "}
          <span className="font-serif-display italic font-medium tracking-normal accent-gradient-text animate-gradient-x">
            Cisa Livia
          </span>{" "}
          Virnandyka.
        </motion.h1>

        {/* Typing subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.28 }}
          className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base lg:justify-start"
        >
          <span className={muted}>{t.hero.iam}</span>
          <span className="font-semibold accent-text">
            {typedRole}
            <span className="animate-blink ml-0.5">|</span>
          </span>
        </motion.div>

        {/* Mobile portrait */}
        <div className="my-6 lg:hidden">{EditorialPortrait}</div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34, duration: 0.65 }}
          className={`mx-auto mt-3 max-w-lg text-sm leading-relaxed lg:mx-0 ${muted}`}
        >
          {t.hero.bio}
        </motion.p>

        {/* CTAs with spring hover */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.65 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
        >
          <motion.a
            href="#projects"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-white shadow-[0_10px_28px_var(--glow)] transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent-2))",
            }}
          >
            <span>{t.hero.explore}</span>
            <ArrowUpRightIcon
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>
          {onOpenResume && (
            <motion.button
              type="button"
              onClick={onOpenResume}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-300 ${
                dark
                  ? "border-[var(--accent)]/40 bg-[var(--accent)]/12 text-[#f5f0eb] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  : "border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[#1c171e] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              }`}
            >
              <FiFileText className="h-3.5 w-3.5" />
              <span>{t.hero.resume}</span>
            </motion.button>
          )}
          <motion.a
            href="#contact"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-300 ${
              dark
                ? "border-white/15 bg-white/[0.03] text-[#f5f0eb] hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                : "border-[#1c171e]/15 bg-white/70 text-[#1c171e] hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
            }`}
          >
            {t.hero.contact}
          </motion.a>
        </motion.div>

        <AnimatedStats />
      </motion.div>

      {/* Right Desktop Portrait with deeper Parallax layer */}
      <motion.div
        style={{ y: cardY }}
        initial={{ opacity: 0, x: 28, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block"
      >
        {EditorialPortrait}
      </motion.div>
    </section>
  );
}
