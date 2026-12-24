import { useTheme } from "../../context/ThemeContext";
import { SparkleIcon } from "./CustomIcons";

const items = [
  "Web Development",
  "Full-Stack Systems",
  "Discord Automation",
  "UI / UX Craft",
  "Next.js & React",
  "TypeScript",
  "Cloudflare Workers",
  "Database Design",
];

export function EditorialMarquee() {
  const { dark } = useTheme();

  return (
    <div
      className={`relative overflow-hidden border-y py-4 backdrop-blur-sm ${
        dark
          ? "border-white/[0.07] bg-white/[0.015]"
          : "border-[#1c171e]/[0.07] bg-white/45"
      }`}
    >
      <div className="flex w-max animate-marquee-always items-center gap-8 hover:[animation-play-state:paused]">
        {[...items, ...items, ...items].map((label, idx) => (
          <div key={idx} className="flex shrink-0 items-center gap-8">
            <span
              className={`font-serif-display text-lg sm:text-xl italic tracking-wide transition-colors hover:text-[#b86b77] dark:hover:text-[#d99ba5] ${
                dark ? "text-[#f5f0eb]/75" : "text-[#1c171e]/75"
              }`}
            >
              {label}
            </span>
            <SparkleIcon
              size={12}
              className="text-[#b86b77]/70 dark:text-[#d99ba5]/70"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
