import type { CSSProperties } from "react";

export interface FontPair {
  id: string;
  label: string;
  heading: string;
  body: string;
  /** Query string do Google Fonts (sem o "family="), ou null se a fonte já vem no index.html. */
  google: string | null;
}

export const FONT_PAIRS: FontPair[] = [
  {
    id: "moderna",
    label: "Moderna",
    heading: "Montserrat",
    body: "Inter",
    google: "Montserrat:wght@600;700;800",
  },
  {
    id: "classica",
    label: "Clássica",
    heading: "Playfair Display",
    body: "Lato",
    google: "Playfair+Display:wght@600;700;800&family=Lato:wght@400;700",
  },
  {
    id: "executiva",
    label: "Executiva",
    heading: "Raleway",
    body: "Roboto",
    google: "Raleway:wght@600;700;800&family=Roboto:wght@400;500;700",
  },
  {
    id: "arrojada",
    label: "Arrojada",
    heading: "Poppins",
    body: "Inter",
    google: null,
  },
  {
    id: "editorial",
    label: "Editorial",
    heading: "Merriweather",
    body: "Open Sans",
    google: "Merriweather:wght@700;900&family=Open+Sans:wght@400;600;700",
  },
];

export interface ColorPreset {
  id: string;
  label: string;
  hex: string;
}

export const COLOR_PRESETS: ColorPreset[] = [
  { id: "laranja", label: "Laranja", hex: "#EA6A0A" },
  { id: "grafite", label: "Grafite", hex: "#27272A" },
  { id: "azul", label: "Azul", hex: "#1D3FD4" },
  { id: "verde", label: "Verde", hex: "#0F7B5F" },
  { id: "vinho", label: "Vinho", hex: "#9F1239" },
];

export const DEFAULT_COLOR = COLOR_PRESETS[0].hex;
/** Azul usado só em pequenos pontos de apoio (gráficos), como pediu a diretoria: laranja e branco no comando. */
export const SPOT_BLUE = "#2F4FD8";

/** Escolhe texto branco ou escuro, conforme a luminância da cor da marca. */
export function readableInk(hex: string): "#ffffff" | "#18181b" {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) return "#ffffff";
  const [r, g, b] = [m[1], m[2], m[3]].map((h) => {
    const c = parseInt(h, 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.5 ? "#18181b" : "#ffffff";
}

export interface StudyTheme {
  color: string;
  font: FontPair;
}

export function themeVars({ color, font }: StudyTheme): CSSProperties {
  return {
    "--brand": color,
    "--brand-ink": readableInk(color),
    "--brand-soft": `color-mix(in srgb, ${color} 12%, white)`,
    "--brand-light": `color-mix(in srgb, ${color} 50%, white)`,
    "--spot": SPOT_BLUE,
    "--f-head": `"${font.heading}"`,
    "--f-body": `"${font.body}"`,
  } as CSSProperties;
}

const loaded = new Set<string>();

/** Carrega a fonte do Google Fonts uma única vez, só no navegador e só quando necessário. */
export function loadFontPair(pair: FontPair) {
  if (typeof document === "undefined" || !pair.google || loaded.has(pair.id)) return;
  loaded.add(pair.id);
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${pair.google}&display=swap`;
  document.head.appendChild(link);
}

export function initials(name: string): string {
  const words = name
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "AL";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}
