import { useTheme } from "../context/ThemeContext";
import { useTypingEffect } from "../hooks/useTypingEffect";
import { LiveStatus } from "./ui/LiveStatus";
import { useLanyard } from "../hooks/useLanyard";
import { DISCORD_USER_ID } from "../data/socials";
import { AnimatedStats } from "./ui/AnimatedStats";
import { ArrowUpRightIcon, SparkleIcon } from "./ui/CustomIcons";

const roles = ["Web Developer", "System Builder", "Bot Creator", "UI Craftsperson"];

export function Hero() {
  const { dark } = useTheme();
  const typedRole = useTypingEffect(roles, 85, 45, 2200);
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const { data: lanyardData } = useLanyard(DISCORD_USER_ID);
  const status = lanyardData?.discord_status || "offline";

  const statusMeta = {
    online: { color: "bg-emerald-500", label: "Online" },
    idle: { color: "bg-amber-400", label: "Idle" },
    dnd: { color: "bg-rose-500", label: "Focused" },
    offline: { color: "bg-zinc-400", label: "Offline" },
  }[status];

  const EditorialPortrait = (
    <div
      className={`relative mx-auto w-full max-w-[295px] rounded-[24px] border p-3.5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 ${dark
          ? "border-white/[0.09] bg-[#15111b]/80 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
          : "border-[#1c171e]/[0.09] bg-white/85 shadow-[0_24px_70px_rgba(28,23,30,0.06)]"
        }`}
    >
      {/* Top editorial bar */}
      <div className="mb-2.5 flex items-center justify-between">
        <span className={`font-mono-meta text-[9px] uppercase tracking-[0.2em] ${muted}`}>
          Palembang, ID
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono-meta text-[9px] ${dark ? "border-white/10 text-[#d99ba5]" : "border-[#1c171e]/10 text-[#6e6370]"
            }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.color}`} />
          {statusMeta.label}
        </span>
      </div>

      {/* Portrait frame (1:1) */}
      <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-[18px]">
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

      <LiveStatus
        spotify={lanyardData?.spotify || null}
        activities={lanyardData?.activities || []}
      />
    </div>
  );

  return (
    <section className="relative mx-auto grid min-h-[calc(100vh-1rem)] max-w-6xl items-center gap-8 px-5 pb-8 pt-20 sm:pt-24 lg:grid-cols-[1.2fr_0.8fr]">
      {/* Left Editorial Column */}
      <div className="animate-fade-up text-center lg:text-left">
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 backdrop-blur-md ${dark
              ? "border-white/10 bg-white/[0.03] text-[#d99ba5]"
              : "border-[#1c171e]/10 bg-white/70 text-[#b86b77]"
            }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#b86b77] dark:bg-[#d99ba5] animate-pulse" />
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.22em]">
            Available for creative projects
          </span>
        </div>

        <h1 className="font-serif-display text-4xl font-medium leading-[1.06] tracking-tight sm:text-5xl lg:text-[56px] xl:text-[64px]">
          Hi, I&apos;m{" "}
          <span className="italic font-normal text-[#b86b77] dark:text-[#d99ba5]">
            Cisa Livia
          </span>{" "}
          Virnandyka.
        </h1>

        {/* Typing subtitle */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base lg:justify-start">
          <span className={muted}>I&apos;m a</span>
          <span className="font-medium text-[#b86b77] dark:text-[#d99ba5]">
            {typedRole}
            <span className="animate-blink ml-0.5">|</span>
          </span>
        </div>

        {/* Mobile portrait */}
        <div className="my-6 lg:hidden">{EditorialPortrait}</div>

        <p className={`mx-auto mt-3 max-w-lg text-sm leading-relaxed lg:mx-0 ${muted}`}>
          Fresh graduate in Informatics Management (Manajemen Informatika) from Sriwijaya
          University who loves turning ideas into minimalist websites, structured information
          systems, and custom Discord automation bots.
        </p>

        {/* CTAs */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
          <a
            href="#projects"
            className={`group inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${dark
                ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[#d99ba5]"
                : "bg-[#1c171e] text-[#faf8f5] hover:bg-[#b86b77]"
              }`}
          >
            <span>Explore Works</span>
            <ArrowUpRightIcon
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href="#contact"
            className={`inline-flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] ${dark
                ? "border-white/15 bg-white/[0.03] text-[#f5f0eb] hover:border-[#d99ba5]/50 hover:text-[#d99ba5]"
                : "border-[#1c171e]/15 bg-white/70 text-[#1c171e] hover:border-[#b86b77]/50 hover:text-[#b86b77]"
              }`}
          >
            Get in Touch
          </a>
        </div>

        <AnimatedStats />
      </div>

      {/* Right Desktop Portrait */}
      <div className="hidden lg:block animate-slide-in-right">{EditorialPortrait}</div>
    </section>
  );
}
