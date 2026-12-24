import { useTheme } from "../../context/ThemeContext";

export function SectionDivider() {
  const { dark } = useTheme();
  return (
    <div className="mx-auto my-6 max-w-6xl px-5">
      <div
        className={`h-px w-full ${
          dark
            ? "bg-gradient-to-r from-transparent via-white/10 to-transparent"
            : "bg-gradient-to-r from-transparent via-[#1c171e]/10 to-transparent"
        }`}
      />
    </div>
  );
}
