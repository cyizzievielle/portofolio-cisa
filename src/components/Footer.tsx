import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { footerSocials } from "../data/socials";
import { FaGithub, FaInstagram, FaLinkedinIn, FaDiscord } from "react-icons/fa";
import { HeartIcon } from "./ui/CustomIcons";

export function Footer() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const getIcon = (title: string) => {
    switch (title.toLowerCase()) {
      case "github":
        return <FaGithub />;
      case "instagram":
        return <FaInstagram />;
      case "linkedin":
        return <FaLinkedinIn />;
      case "discord":
        return <FaDiscord />;
      default:
        return null;
    }
  };

  return (
    <footer
      className={`mt-16 border-t px-6 py-14 ${
        dark
          ? "border-white/[0.08] bg-[#09070c] text-[#f5f0eb]"
          : "border-[#1c171e]/[0.08] bg-[#f4efe9]/60 text-[#1c171e]"
      }`}
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_0.8fr_0.7fr]">
        <div className="space-y-4">
          <a href="#" className="font-serif-display text-3xl italic font-semibold tracking-tight">
            Cisa<span className="text-[#b86b77] dark:text-[#d99ba5]">.</span>
          </a>
          <p className={`max-w-sm text-sm leading-relaxed ${muted}`}>
            {t.footer.bio}
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
            {t.footer.index}
          </h4>
          <div className="flex flex-col gap-2.5 text-sm">
            {(["About", "Skills", "Projects", "Contact"] as const).map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`w-fit transition hover:text-[#b86b77] dark:hover:text-[#d99ba5] ${muted}`}
              >
                {t.nav[link]}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
            {t.footer.elsewhere}
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {footerSocials.map((link) => (
              <a
                key={link.title}
                href={link.href}
                target={link.href === "#" ? undefined : "_blank"}
                rel={link.href === "#" ? undefined : "noopener noreferrer"}
                title={link.title}
                className={`flex h-10 w-10 items-center justify-center rounded-full border text-base transition-all duration-300 hover:-translate-y-0.5 ${
                  dark
                    ? "border-white/10 bg-white/[0.03] text-[#9e93a3] hover:border-[#d99ba5]/40 hover:text-[#d99ba5]"
                    : "border-[#1c171e]/10 bg-white text-[#6e6370] hover:border-[#b86b77]/40 hover:text-[#b86b77]"
                }`}
              >
                {getIcon(link.title)}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className={`mx-auto mt-12 flex max-w-6xl flex-col gap-3 border-t pt-6 font-mono-meta text-[11px] sm:flex-row sm:justify-between ${
          dark ? "border-white/[0.08] text-[#9e93a3]/60" : "border-[#1c171e]/[0.08] text-[#6e6370]/70"
        }`}
      >
        <span>© {new Date().getFullYear()} Cisa Livia Virnandyka</span>
        <span className="inline-flex items-center gap-1.5">
          {t.footer.crafted} <HeartIcon size={12} className="text-[#b86b77] dark:text-[#d99ba5]" /> {t.footer.using}
        </span>
      </div>
    </footer>
  );
}
