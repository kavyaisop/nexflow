export const easings = {
  smooth: [0.22, 1, 0.36, 1] as const,
  snap: [0.16, 1, 0.3, 1] as const,
  elastic: [0.34, 1.56, 0.64, 1] as const,
  out: [0, 0, 0.2, 1] as const
};

export const durations = {
  fast: 0.18,
  base: 0.32,
  slow: 0.55,
  cinematic: 0.9
};

export const stagger = {
  tight: 0.04,
  base: 0.08,
  wide: 0.14
};

export const spring = {
  soft: { type: "spring" as const, stiffness: 120, damping: 22 },
  snappy: { type: "spring" as const, stiffness: 280, damping: 26 },
  magnetic: { type: "spring" as const, stiffness: 400, damping: 28 }
};
