import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type PaletteId = "prism" | "rose" | "aurora" | "moonlight" | "matcha";

export const PALETTES: { id: PaletteId; name: string; swatch: string }[] = [
  { id: "prism", name: "Creative Prism", swatch: "linear-gradient(135deg,#f472b6,#60a5fa)" },
  { id: "rose", name: "Rose Dust", swatch: "linear-gradient(135deg,#d99ba5,#8b6b8f)" },
  { id: "aurora", name: "Aurora", swatch: "linear-gradient(135deg,#38bdf8,#a855f7)" },
  { id: "moonlight", name: "Moonlight", swatch: "linear-gradient(135deg,#93c5fd,#c4b5fd)" },
  { id: "matcha", name: "Matcha Silk", swatch: "linear-gradient(135deg,#6ee7b7,#d4a373)" },
];

type ThemeContextType = {
  dark: boolean;
  toggle: () => void;
  palette: PaletteId;
  setPalette: (p: PaletteId) => void;
  cyclePalette: () => void;
};

const ThemeContext = createContext<ThemeContextType>({
  dark: false,
  toggle: () => {},
  palette: "rose",
  setPalette: () => {},
  cyclePalette: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("cisa-theme");
    return saved ? saved === "dark" : true;
  });

  const [palette, setPalette] = useState<PaletteId>(() => {
    if (typeof window === "undefined") return "prism";
    const saved = localStorage.getItem("cisa-palette") as PaletteId | null;
    return saved && PALETTES.some((p) => p.id === saved) ? saved : "prism";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("cisa-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    document.documentElement.setAttribute("data-palette", palette);
    localStorage.setItem("cisa-palette", palette);
  }, [palette]);

  const cyclePalette = () => {
    setPalette((prev) => {
      const idx = PALETTES.findIndex((p) => p.id === prev);
      return PALETTES[(idx + 1) % PALETTES.length].id;
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        dark,
        toggle: () => setDark((d) => !d),
        palette,
        setPalette,
        cyclePalette,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
