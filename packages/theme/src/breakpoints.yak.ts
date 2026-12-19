// Media query preludes, used as `${breakpoints.md} { … }` inside a template.
export const breakpoints = {
  sm: "@media (min-width: 480px)",
  md: "@media (min-width: 768px)",
  lg: "@media (min-width: 1024px)",
  xl: "@media (min-width: 1280px)",
  hover: "@media (hover: hover)",
  reducedMotion: "@media (prefers-reduced-motion: reduce)",
} as const;
