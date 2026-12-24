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
      <div className="mb-4 inline-flex items-center gap-2.5">
        {index && (
          <span className="font-mono-meta text-[11px] tracking-widest text-[#b86b77] dark:text-[#d99ba5]">
            {index}
          </span>
        )}
        <span className="h-px w-6 bg-[#b86b77]/40 dark:bg-[#d99ba5]/40" />
        <span
          className={`font-mono-meta text-[11px] font-medium uppercase tracking-[0.26em] ${
            dark ? "text-[#d99ba5]" : "text-[#b86b77]"
          }`}
        >
          {label}
        </span>
        <span className="h-px w-6 bg-[#b86b77]/40 dark:bg-[#d99ba5]/40" />
      </div>

      <h2
        className={`font-serif-display text-4xl font-medium tracking-tight leading-[1.1] sm:text-5xl lg:text-[54px] ${
          dark ? "text-[#f5f0eb]" : "text-[#1c171e]"
        }`}
      >
        {title}{" "}
        {italicWord && (
          <span className="italic font-normal text-[#b86b77] dark:text-[#d99ba5]">
            {italicWord}
          </span>
        )}
      </h2>
    </div>
  );
}
