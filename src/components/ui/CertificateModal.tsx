import { useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { FiX } from "react-icons/fi";
import { ArrowUpRightIcon } from "./CustomIcons";

type CertData = {
  title: string;
  desc: string;
  image: string;
};

type Props = {
  cert: CertData;
  onClose: () => void;
};

export function CertificateModal({ cert, onClose }: Props) {
  const { dark } = useTheme();
  const muted = dark ? "text-[#9e93a3]" : "text-[#6e6370]";

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9999] grid place-items-center overflow-y-auto bg-black/70 p-4 sm:p-6 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`animate-modal-in my-auto w-full max-w-2xl overflow-hidden rounded-[26px] border shadow-2xl ${
          dark
            ? "border-white/10 bg-[#120e17] text-[#f5f0eb]"
            : "border-[#1c171e]/10 bg-[#faf8f5] text-[#1c171e]"
        }`}
      >
        <div
          className={`flex items-center justify-between border-b px-6 py-4 ${
            dark ? "border-white/10" : "border-[#1c171e]/10"
          }`}
        >
          <div>
            <span className="font-mono-meta text-[10px] uppercase tracking-[0.22em] text-[#b86b77] dark:text-[#d99ba5]">
              Achievement
            </span>
            <h3 className="mt-0.5 font-serif-display text-2xl font-semibold">
              {cert.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition hover:rotate-90 ${
              dark ? "border-white/10 text-[#f5f0eb]" : "border-[#1c171e]/10 text-[#1c171e]"
            }`}
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={cert.image}
              alt={cert.title}
              className="mx-auto max-h-[45vh] w-auto rounded-2xl object-contain shadow-md"
            />
          </div>

          <p className={`mt-5 text-sm leading-relaxed ${muted}`}>{cert.desc}</p>

          <div
            className={`mt-6 flex items-center justify-end gap-3 border-t pt-4 ${
              dark ? "border-white/10" : "border-[#1c171e]/10"
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              className={`rounded-full border px-5 py-2 text-xs font-medium transition ${
                dark
                  ? "border-white/10 text-[#9e93a3] hover:text-[#f5f0eb]"
                  : "border-[#1c171e]/10 text-[#6e6370] hover:text-[#1c171e]"
              }`}
            >
              Close
            </button>
            <a
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition hover:-translate-y-0.5 ${
                dark
                  ? "bg-[#f5f0eb] text-[#0b090e] hover:bg-[#d99ba5]"
                  : "bg-[#1c171e] text-[#faf8f5] hover:bg-[#b86b77]"
              }`}
            >
              <span>Full Resolution</span>
              <ArrowUpRightIcon size={13} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
