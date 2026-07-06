/** NexFlow V2 — single vibrant identity, no theme switching */

export const palette = {
  blue: "#2563EB",
  sky: "#38BDF8",
  azure: "#0EA5E9",
  cyan: "#06B6D4",
  turquoise: "#2DD4BF",
  teal: "#14B8A6",
  mint: "#34D399",
  emerald: "#10B981",
  lime: "#84CC16",
  yellow: "#FACC15",
  amber: "#F59E0B",
  orange: "#FB923C",
  coral: "#FB7185",
  rose: "#F43F5E",
  magenta: "#EC4899",
  purple: "#8B5CF6",
  indigo: "#6366F1",
  lavender: "#C4B5FD",
  gold: "#D4AF37"
} as const;

export type PaletteKey = keyof typeof palette;

export const sectionBackgrounds = [
  "#FFFFFF",
  "#FAFBFC",
  "#F8FAFC",
  "#F3F6FB",
  "#EEF4FF",
  "#EDFDF8",
  "#F9F5FF"
] as const;

export const sectionAccents: PaletteKey[] = [
  "blue",
  "cyan",
  "purple",
  "emerald",
  "amber",
  "rose",
  "indigo",
  "teal",
  "magenta",
  "orange",
  "sky",
  "lavender"
];

export const serviceColors: PaletteKey[] = [
  "blue",
  "purple",
  "cyan",
  "emerald",
  "amber",
  "rose",
  "indigo",
  "teal",
  "magenta",
  "orange"
];

export const caseStudyColors: PaletteKey[] = ["cyan", "indigo", "emerald"];

export function accentText(key: PaletteKey) {
  return { color: palette[key] };
}

export function accentBg(key: PaletteKey, opacity = 0.12) {
  return { backgroundColor: `${palette[key]}${Math.round(opacity * 255).toString(16).padStart(2, "0")}` };
}

/** Tailwind-safe class maps */
export const accentClasses: Record<
  PaletteKey,
  { text: string; bg: string; border: string; glow: string; gradient: string }
> = {
  blue: {
    text: "text-[#2563EB]",
    bg: "bg-[#2563EB]/10",
    border: "border-[#2563EB]/25",
    glow: "shadow-[0_8px_32px_rgba(37,99,235,0.15)]",
    gradient: "from-[#2563EB] to-[#38BDF8]"
  },
  sky: {
    text: "text-[#38BDF8]",
    bg: "bg-[#38BDF8]/12",
    border: "border-[#38BDF8]/25",
    glow: "shadow-[0_8px_32px_rgba(56,189,248,0.15)]",
    gradient: "from-[#38BDF8] to-[#0EA5E9]"
  },
  azure: {
    text: "text-[#0EA5E9]",
    bg: "bg-[#0EA5E9]/12",
    border: "border-[#0EA5E9]/25",
    glow: "shadow-[0_8px_32px_rgba(14,165,233,0.15)]",
    gradient: "from-[#0EA5E9] to-[#06B6D4]"
  },
  cyan: {
    text: "text-[#06B6D4]",
    bg: "bg-[#06B6D4]/12",
    border: "border-[#06B6D4]/25",
    glow: "shadow-[0_8px_32px_rgba(6,182,212,0.15)]",
    gradient: "from-[#06B6D4] to-[#2DD4BF]"
  },
  turquoise: {
    text: "text-[#2DD4BF]",
    bg: "bg-[#2DD4BF]/12",
    border: "border-[#2DD4BF]/25",
    glow: "shadow-[0_8px_32px_rgba(45,212,191,0.15)]",
    gradient: "from-[#2DD4BF] to-[#14B8A6]"
  },
  teal: {
    text: "text-[#14B8A6]",
    bg: "bg-[#14B8A6]/12",
    border: "border-[#14B8A6]/25",
    glow: "shadow-[0_8px_32px_rgba(20,184,166,0.15)]",
    gradient: "from-[#14B8A6] to-[#34D399]"
  },
  mint: {
    text: "text-[#34D399]",
    bg: "bg-[#34D399]/12",
    border: "border-[#34D399]/25",
    glow: "shadow-[0_8px_32px_rgba(52,211,153,0.15)]",
    gradient: "from-[#34D399] to-[#10B981]"
  },
  emerald: {
    text: "text-[#10B981]",
    bg: "bg-[#10B981]/12",
    border: "border-[#10B981]/25",
    glow: "shadow-[0_8px_32px_rgba(16,185,129,0.15)]",
    gradient: "from-[#10B981] to-[#84CC16]"
  },
  lime: {
    text: "text-[#84CC16]",
    bg: "bg-[#84CC16]/12",
    border: "border-[#84CC16]/25",
    glow: "shadow-[0_8px_32px_rgba(132,204,22,0.15)]",
    gradient: "from-[#84CC16] to-[#FACC15]"
  },
  yellow: {
    text: "text-[#FACC15]",
    bg: "bg-[#FACC15]/15",
    border: "border-[#FACC15]/30",
    glow: "shadow-[0_8px_32px_rgba(250,204,21,0.15)]",
    gradient: "from-[#FACC15] to-[#F59E0B]"
  },
  amber: {
    text: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]/12",
    border: "border-[#F59E0B]/25",
    glow: "shadow-[0_8px_32px_rgba(245,158,11,0.15)]",
    gradient: "from-[#F59E0B] to-[#FB923C]"
  },
  orange: {
    text: "text-[#FB923C]",
    bg: "bg-[#FB923C]/12",
    border: "border-[#FB923C]/25",
    glow: "shadow-[0_8px_32px_rgba(251,146,60,0.15)]",
    gradient: "from-[#FB923C] to-[#FB7185]"
  },
  coral: {
    text: "text-[#FB7185]",
    bg: "bg-[#FB7185]/12",
    border: "border-[#FB7185]/25",
    glow: "shadow-[0_8px_32px_rgba(251,113,133,0.15)]",
    gradient: "from-[#FB7185] to-[#F43F5E]"
  },
  rose: {
    text: "text-[#F43F5E]",
    bg: "bg-[#F43F5E]/12",
    border: "border-[#F43F5E]/25",
    glow: "shadow-[0_8px_32px_rgba(244,63,94,0.15)]",
    gradient: "from-[#F43F5E] to-[#EC4899]"
  },
  magenta: {
    text: "text-[#EC4899]",
    bg: "bg-[#EC4899]/12",
    border: "border-[#EC4899]/25",
    glow: "shadow-[0_8px_32px_rgba(236,72,153,0.15)]",
    gradient: "from-[#EC4899] to-[#8B5CF6]"
  },
  purple: {
    text: "text-[#8B5CF6]",
    bg: "bg-[#8B5CF6]/12",
    border: "border-[#8B5CF6]/25",
    glow: "shadow-[0_8px_32px_rgba(139,92,246,0.15)]",
    gradient: "from-[#8B5CF6] to-[#6366F1]"
  },
  indigo: {
    text: "text-[#6366F1]",
    bg: "bg-[#6366F1]/12",
    border: "border-[#6366F1]/25",
    glow: "shadow-[0_8px_32px_rgba(99,102,241,0.15)]",
    gradient: "from-[#6366F1] to-[#2563EB]"
  },
  lavender: {
    text: "text-[#7C6BC4]",
    bg: "bg-[#C4B5FD]/25",
    border: "border-[#C4B5FD]/40",
    glow: "shadow-[0_8px_32px_rgba(196,181,253,0.2)]",
    gradient: "from-[#C4B5FD] to-[#8B5CF6]"
  },
  gold: {
    text: "text-[#B8941F]",
    bg: "bg-[#D4AF37]/15",
    border: "border-[#D4AF37]/30",
    glow: "shadow-[0_8px_32px_rgba(212,175,55,0.15)]",
    gradient: "from-[#D4AF37] to-[#F59E0B]"
  }
};

export const sectionBgClasses = [
  "bg-[#FFFFFF]",
  "bg-[#FAFBFC]",
  "bg-[#F8FAFC]",
  "bg-[#F3F6FB]",
  "bg-[#EEF4FF]",
  "bg-[#EDFDF8]",
  "bg-[#F9F5FF]"
];
