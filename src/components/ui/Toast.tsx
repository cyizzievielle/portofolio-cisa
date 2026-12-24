import { useTheme } from "../../context/ThemeContext";
import { CheckIcon } from "./CustomIcons";

export function Toast({ message }: { message: string }) {
  const { dark } = useTheme();
  if (!message) return null;
  return (
    <div
      className={`fixed bottom-6 right-6 z-[9999] flex items-center gap-2.5 animate-badge-pop rounded-full border px-5 py-3 text-xs font-semibold tracking-wide backdrop-blur-xl shadow-xl ${
        dark
          ? "border-[#d99ba5]/30 bg-[#15111b]/95 text-[#f5f0eb]"
          : "border-[#b86b77]/25 bg-white/95 text-[#1c171e]"
      }`}
    >
      <span className="grid h-5 w-5 place-items-center rounded-full bg-[#b86b77]/15 text-[#b86b77] dark:text-[#d99ba5]">
        <CheckIcon size={12} />
      </span>
      <span>{message}</span>
    </div>
  );
}
