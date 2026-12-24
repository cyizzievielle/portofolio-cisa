import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Card } from "./ui/Card";
import { SectionTitle } from "./ui/SectionTitle";
import { Toast } from "./ui/Toast";
import { SocialLogo } from "./shared/SocialLogo";
import { contactLinks } from "../data/socials";
import { ArrowUpRightIcon } from "./ui/CustomIcons";

export function Contact() {
  const { dark } = useTheme();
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
      showToast("Message sent successfully");
    } catch {
      showToast("Failed to send message");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section id="contact" className="reveal mx-auto max-w-6xl px-5 py-20">
        <SectionTitle index="09" label="Contact" title="Let's" italicWord="Connect" />

        <div className="mb-10 grid grid-cols-2 gap-3.5 lg:grid-cols-5">
          {contactLinks.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.title === "Email" ? undefined : "_blank"}
              rel={item.title === "Email" ? undefined : "noopener noreferrer"}
              className={`group relative flex flex-col items-center rounded-[22px] border p-5 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${surface}`}
            >
              <div
                className={`mb-3 grid h-11 w-11 place-items-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${
                  dark
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-[#1c171e]/10 bg-[#faf8f5]"
                }`}
              >
                <SocialLogo name={item.title} />
              </div>
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className={`mt-1 max-w-full truncate text-xs ${muted}`}>{item.value}</p>
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText("@2cyi");
              showToast("Discord handle @2cyi copied");
            }}
            className={`group relative col-span-2 flex flex-col items-center rounded-[22px] border p-5 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 lg:col-span-1 ${surface}`}
          >
            <div
              className={`mb-3 grid h-11 w-11 place-items-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${
                dark
                  ? "border-white/10 bg-white/[0.04]"
                  : "border-[#1c171e]/10 bg-[#faf8f5]"
              }`}
            >
              <SocialLogo name="Discord" />
            </div>
            <h3 className="text-sm font-semibold">Discord</h3>
            <p className={`mt-1 text-xs ${muted}`}>@2cyi · click to copy</p>
          </button>
        </div>

        <Card className="mx-auto max-w-4xl p-6 sm:p-9">
          <div className="mb-7">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
              Direct Inquiry
            </span>
            <h3 className="mt-2 font-serif-display text-3xl font-medium">
              Send a <span className="italic text-[#b86b77] dark:text-[#d99ba5]">note</span>
            </h3>
            <p className={`mt-2 text-sm ${muted}`}>
              Open for collaborations, website commissions, bot development, or a friendly hello.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                name="name"
                required
                autoComplete="name"
                className={`rounded-2xl border px-4 py-3.5 text-base sm:text-sm outline-none transition ${inputClass}`}
                placeholder="Your Name"
              />
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className={`rounded-2xl border px-4 py-3.5 text-base sm:text-sm outline-none transition ${inputClass}`}
                placeholder="Your Email"
              />
            </div>
            <input type="hidden" name="_subject" value="New message from Portfolio Cisa" />
            <textarea
              name="message"
              required
              className={`min-h-36 rounded-2xl border px-4 py-3.5 text-base sm:text-sm outline-none transition ${inputClass}`}
              placeholder="Write your message..."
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
              <span>{sending ? "Sending..." : "Send Message"}</span>
              {!sending && <ArrowUpRightIcon size={15} />}
            </button>
          </form>
        </Card>
      </section>

      <Toast message={toast} />
    </>
  );
}
