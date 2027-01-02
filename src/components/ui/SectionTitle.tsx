import { useTheme } from "../../context/ThemeContext";

export function SectionTitle({
  label,
  title,
  italicWord,
  index,
}: {
  label: string;
  title: string;
  italicWord?: string;
  index?: string;
}) {
  const { dark } = useTheme();

  return (
    <div className="mb-14 text-center">
      <div
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1 backdrop-blur-md ${
          dark
            ? "border-white/[0.1] bg-white/[0.03]"
            : "border-[#1c171e]/[0.09] bg-white/75"
        }`}
      >
        <span
          className="h-1.5 w-1.5 rounded-full animate-pulse"
          style={{ backgroundColor: "var(--accent)" }}
        />
        {index && (
          <span className="font-mono-meta text-[10px] tracking-widest accent-text">
            {index} /
          </span>
        )}
        <span className="font-mono-meta text-[10px] font-medium uppercase tracking-[0.22em] accent-text">
          {label}
        </span>
      </div>

      <h2
        className={`font-creative text-3xl font-bold tracking-[-0.03em] leading-[1.08] sm:text-5xl lg:text-[52px] ${
          dark ? "text-[#f5f0eb]" : "text-[#1c171e]"
        }`}
      >
        {title}{" "}
        {italicWord && (
          <span className="font-serif-display italic font-medium tracking-normal accent-gradient-text animate-gradient-x">
            {italicWord}
          </span>
        )}
      </h2>
    </div>
  );
}
