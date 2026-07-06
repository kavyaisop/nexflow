/**
 * Artist-crafted atmospheric backgrounds.
 * Each scene uses 2–3 harmonious tones on a warm paper canvas —
 * like watercolor washes, not rainbow gradients.
 */

export type MeshBackground = {
  /** Paper / canvas base */
  canvas: string;
  /** Atmospheric color wash */
  wash?: string;
  /** Soft light blooms — keep opacity low */
  blooms: { color: string; position: string; size: string }[];
  /** Highlight sheen for depth */
  sheen?: string;
  vignette?: boolean;
};

/** Warm ivory — shared foundation */
export const paper = "#FAF8F5";

export const sectionMeshes: MeshBackground[] = [
  {
    // Dawn — blush rose meets morning sky
    canvas: paper,
    wash: "linear-gradient(152deg, rgba(255,228,230,0.55) 0%, rgba(248,250,252,0.2) 45%, rgba(224,242,254,0.4) 100%)",
    blooms: [
      { color: "rgba(251,207,232,0.28)", position: "12% 30%", size: "62vw" },
      { color: "rgba(186,230,253,0.22)", position: "88% 15%", size: "58vw" }
    ],
    sheen: "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, transparent 40%)",
    vignette: true
  },
  {
    // Lilac hour — soft violet atmosphere
    canvas: "#F9F8FC",
    wash: "linear-gradient(145deg, rgba(237,233,254,0.6) 0%, rgba(248,250,252,0.25) 55%, rgba(224,231,255,0.35) 100%)",
    blooms: [
      { color: "rgba(196,181,253,0.25)", position: "20% 20%", size: "55vw" },
      { color: "rgba(165,180,252,0.18)", position: "75% 70%", size: "50vw" }
    ],
    sheen: "linear-gradient(125deg, rgba(255,255,255,0.35) 0%, transparent 50%)",
    vignette: true
  },
  {
    // Sea glass — cool teal whisper
    canvas: "#F7FAFA",
    wash: "linear-gradient(160deg, rgba(204,251,241,0.45) 0%, rgba(240,249,255,0.3) 50%, rgba(248,250,252,0.2) 100%)",
    blooms: [
      { color: "rgba(153,246,228,0.22)", position: "8% 60%", size: "58vw" },
      { color: "rgba(186,230,253,0.2)", position: "82% 25%", size: "52vw" }
    ],
    vignette: true
  },
  {
    // Golden linen — warm sand & peach
    canvas: "#FBF9F6",
    wash: "linear-gradient(140deg, rgba(254,243,199,0.4) 0%, rgba(255,251,235,0.25) 40%, rgba(255,247,237,0.35) 100%)",
    blooms: [
      { color: "rgba(253,230,138,0.2)", position: "15% 45%", size: "54vw" },
      { color: "rgba(254,215,170,0.18)", position: "80% 20%", size: "48vw" }
    ],
    sheen: "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, transparent 35%)",
    vignette: true
  },
  {
    // Twilight — periwinkle dusk
    canvas: "#F8F9FC",
    wash: "linear-gradient(135deg, rgba(224,231,255,0.5) 0%, rgba(237,233,254,0.35) 50%, rgba(248,250,252,0.2) 100%)",
    blooms: [
      { color: "rgba(165,180,252,0.24)", position: "25% 15%", size: "56vw" },
      { color: "rgba(196,181,253,0.2)", position: "70% 80%", size: "50vw" }
    ],
    vignette: true
  },
  {
    // Garden — sage & cream
    canvas: "#F8FAF8",
    wash: "linear-gradient(155deg, rgba(209,250,229,0.4) 0%, rgba(247,254,249,0.25) 45%, rgba(254,252,232,0.2) 100%)",
    blooms: [
      { color: "rgba(167,243,208,0.22)", position: "10% 25%", size: "52vw" },
      { color: "rgba(217,249,157,0.14)", position: "85% 55%", size: "46vw" }
    ],
    vignette: true
  },
  {
    // Moonlit — silver blue calm
    canvas: "#F7F8FA",
    wash: "linear-gradient(130deg, rgba(224,242,254,0.45) 0%, rgba(241,245,249,0.3) 50%, rgba(237,233,254,0.25) 100%)",
    blooms: [
      { color: "rgba(186,230,253,0.22)", position: "50% 10%", size: "60vw" },
      { color: "rgba(199,210,254,0.16)", position: "20% 75%", size: "48vw" }
    ],
    sheen: "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, transparent 45%)",
    vignette: true
  }
];

export const heroMesh: MeshBackground = {
  canvas: paper,
  wash: "linear-gradient(128deg, rgba(255,237,230,0.45) 0%, rgba(248,246,255,0.35) 28%, rgba(237,245,255,0.4) 58%, rgba(255,251,245,0.35) 100%)",
  blooms: [
    { color: "rgba(196,181,253,0.26)", position: "5% 15%", size: "65vw" },
    { color: "rgba(251,207,232,0.2)", position: "95% 10%", size: "58vw" },
    { color: "rgba(186,230,253,0.18)", position: "55% 90%", size: "55vw" }
  ],
  sheen: "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 38%, transparent 72%, rgba(255,255,255,0.2) 100%)",
  vignette: true
};

export const footerMesh: MeshBackground = {
  canvas: "#F9F8FC",
  wash: "linear-gradient(180deg, rgba(237,233,254,0.35) 0%, rgba(224,242,254,0.25) 50%, rgba(248,250,252,0.15) 100%)",
  blooms: [
    { color: "rgba(196,181,253,0.18)", position: "15% 40%", size: "50vw" },
    { color: "rgba(186,230,253,0.15)", position: "85% 30%", size: "45vw" }
  ],
  sheen: "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 50%)",
  vignette: true
};
