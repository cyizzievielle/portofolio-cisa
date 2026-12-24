import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { Card } from "./ui/Card";
import { SectionTitle } from "./ui/SectionTitle";
import { Toast } from "./ui/Toast";
import { SocialLogo } from "./shared/SocialLogo";
import { contactLinks } from "../data/socials";
import { ArrowUpRightIcon } from "./ui/CustomIcons";

export function Contact() {
  const { dark } = useTheme();
  const { t } = useLanguage();
  const [toast, setToast] = useState("");
  const [sending, setSending] = useState(false);
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  const surface = dark
    ? "border-white/[0.08] bg-[#15111b]/75 hover:border-[#d99ba5]/35"
    : "border-[#1c171e]/[0.08] bg-white/80 hover:border-[#b86b77]/35 shadow-[0_8px_30px_rgba(28,23,30,0.03)]";

  const inputClass = dark
    ? "border-white/10 bg-white/[0.03] text-[#f5f0eb] placeholder:text-[#9e93a3]/60 focus:border-[#d99ba5]"
    : "border-[#1c171e]/10 bg-[#faf8f5]/80 text-[#1c171e] placeholder:text-[#6e6370]/60 focus:border-[#b86b77]";

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 2400);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    const form = e.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("https://formspree.io/f/mbdwwjoj", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Message failed");
      form.reset();
      showToast(t.contact.sentOk);
    } catch {
      showToast(t.contact.sentErr);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section id="contact" className="reveal mx-auto max-w-6xl px-5 py-20">
        <SectionTitle index="09" label={t.contact.label} title={t.contact.title} italicWord={t.contact.italic} />

        {/* Compact 5-icon social dock on mobile, full cards on desktop */}
        <div className="mb-8 grid grid-cols-5 gap-2 sm:mb-10 sm:gap-3.5">
          {contactLinks.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.title === "Email" ? undefined : "_blank"}
              rel={item.title === "Email" ? undefined : "noopener noreferrer"}
              aria-label={item.title}
              className={`group relative flex flex-col items-center justify-center rounded-2xl border p-3 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 sm:rounded-[22px] sm:p-5 ${surface}`}
            >
              <div
                className={`grid h-10 w-10 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 sm:mb-3 sm:h-11 sm:w-11 sm:border ${
                  dark
                    ? "sm:border-white/10 sm:bg-white/[0.04]"
                    : "sm:border-[#1c171e]/10 sm:bg-[#faf8f5]"
                }`}
              >
                <SocialLogo name={item.title} />
              </div>
              <h3 className="hidden text-sm font-semibold sm:block">{item.title}</h3>
              <p className={`hidden mt-1 max-w-full truncate text-xs sm:block ${muted}`}>{item.value}</p>
            </a>
          ))}

          <button
            type="button"
            aria-label="Copy Discord @2cyi"
            onClick={() => {
              navigator.clipboard.writeText("@2cyi");
              showToast(t.contact.copied);
            }}
            className={`group relative flex flex-col items-center justify-center rounded-2xl border p-3 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 sm:rounded-[22px] sm:p-5 ${surface}`}
          >
            <div
              className={`grid h-10 w-10 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-110 sm:mb-3 sm:h-11 sm:w-11 sm:border ${
                dark
                  ? "sm:border-white/10 sm:bg-white/[0.04]"
                  : "sm:border-[#1c171e]/10 sm:bg-[#faf8f5]"
              }`}
            >
              <SocialLogo name="Discord" />
            </div>
            <h3 className="hidden text-sm font-semibold sm:block">Discord</h3>
            <p className={`hidden mt-1 text-xs sm:block ${muted}`}>@2cyi · {t.contact.clickToCopy}</p>
          </button>
        </div>

        <Card className="mx-auto max-w-4xl p-6 sm:p-9">
          <div className="mb-7">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
              {t.contact.directLabel}
            </span>
            <h3 className="mt-2 font-serif-display text-3xl font-medium">
              {t.contact.sendTitle} <span className="italic text-[#b86b77] dark:text-[#d99ba5]">{t.contact.sendItalic}</span>
            </h3>
            <p className={`mt-2 text-sm ${muted}`}>
              {t.contact.sendDesc}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                name="name"
                required
                autoComplete="name"
                className={`rounded-2xl border px-4 py-3.5 text-base sm:text-sm outline-none transition ${inputClass}`}
                placeholder={t.contact.namePlaceholder}
              />
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className={`rounded-2xl border px-4 py-3.5 text-base sm:text-sm outline-none transition ${inputClass}`}
                placeholder={t.contact.emailPlaceholder}
              />
            </div>
            <input type="hidden" name="_subject" value="New message from Portfolio Cisa" />
            <textarea
              name="message"
              required
              className={`min-h-36 rounded-2xl border px-4 py-3.5 text-base sm:text-sm outline-none transition ${inputClass}`}
              placeholder={t.contact.msgPlaceholder}
            />
            <button
              type="submit"
              disabled={sending}
              className={`group mt-1 inline-flex min-h-[46px] w-full sm:w-fit items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 ${
                dark
                  ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[#d99ba5]"
                  : "bg-[#1c171e] text-[#faf8f5] hover:bg-[#b86b77]"
              }`}
            >
              <span>{sending ? t.contact.sending : t.contact.sendBtn}</span>
              {!sending && <ArrowUpRightIcon size={15} />}
            </button>
          </form>
        </Card>
      </section>

      <Toast message={toast} />
    </>
  );
}
