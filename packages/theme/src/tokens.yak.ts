export const spacing = {
  xxs: "2px",
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
  xxl: "32px",
  xxxl: "48px",
} as const;

export const radius = {
  sm: "4px",
  md: "8px",
  lg: "12px",
  pill: "999px",
} as const;

export const fontSize = {
  xs: "12px",
  sm: "14px",
  md: "16px",
  lg: "18px",
  xl: "22px",
  xxl: "28px",
  display: "36px",
} as const;

export const fontWeight = {
  regular: "400",
  medium: "500",
  bold: "700",
} as const;

export const lineHeight = {
  tight: "1.2",
  normal: "1.5",
} as const;

export const shadow = {
  sm: "0 1px 2px rgb(20 30 25 / 0.08)",
  md: "0 4px 12px rgb(20 30 25 / 0.12)",
  lg: "0 12px 32px rgb(20 30 25 / 0.18)",
} as const;

export const motion = {
  fast: "120ms ease-out",
  normal: "200ms ease-out",
  slow: "320ms cubic-bezier(0.2, 0.8, 0.2, 1)",
} as const;

export const zIndex = {
  sticky: "10",
  dropdown: "20",
  overlay: "40",
  dialog: "50",
  toast: "60",
} as const;

export const layout = {
  maxWidth: "1280px",
  headerHeight: "64px",
} as const;
