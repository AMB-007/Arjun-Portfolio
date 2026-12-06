/**
 * theme.config.js
 * Light Stone / Vivid Crimson Red / Deep Obsidian palette matching the bold bento showcase design.
 */

export const ENABLE_3D = false;
export const DEFAULT_THEME = "light";

export const THEME_TOKENS = {
  light: {
    id: "light",
    name: "Studio Red & Stone",
    bg: "#F5F5F3",
    surface: "#FFFFFF",
    surfaceElevated: "#FFFFFF",
    subtle: "#ECECE8",
    border: "rgba(17, 17, 17, 0.09)",
    borderSubtle: "rgba(17, 17, 17, 0.06)",
    borderAccent: "rgba(223, 27, 36, 0.35)",

    text: "#111111",
    secondary: "#525252",
    muted: "#737373",

    accent: "#DF1B24",
    accentHover: "#C2161E",
    accentContrast: "#FFFFFF",

    highlight: "#DF1B24",
    highlightText: "#C8151D",

    positive: "#16A34A",
    positiveText: "#15803D",
    negative: "#DC2626",
    negativeText: "#B91C1C",

    chartTier1: "rgba(223, 27, 36, 0.25)",
    chartTier2: "rgba(223, 27, 36, 0.48)",
    chartTier3: "rgba(223, 27, 36, 0.72)",
    chartTier4: "#DF1B24",

    shadowCard: "0 1px 2px rgba(17, 17, 17, 0.04), 0 8px 24px -10px rgba(17, 17, 17, 0.06)",
    shadowElevated: "0 8px 24px rgba(17, 17, 17, 0.08), 0 24px 48px -16px rgba(17, 17, 17, 0.14)",
    innerHighlight: "rgba(255, 255, 255, 0.85)",
    portraitShadowTint: "rgba(17, 17, 17, 0.18)",
    portraitHighlightTint: "rgba(223, 27, 36, 0.10)",
    themeColor: "#F5F5F3",
  },
  dark: {
    id: "dark",
    name: "Studio Red & Stone",
    bg: "#F5F5F3",
    surface: "#FFFFFF",
    surfaceElevated: "#FFFFFF",
    subtle: "#ECECE8",
    border: "rgba(17, 17, 17, 0.09)",
    borderSubtle: "rgba(17, 17, 17, 0.06)",
    borderAccent: "rgba(223, 27, 36, 0.35)",
    text: "#111111",
    secondary: "#525252",
    muted: "#737373",
    accent: "#DF1B24",
    accentHover: "#C2161E",
    accentContrast: "#FFFFFF",
    highlight: "#DF1B24",
    highlightText: "#C8151D",
    positive: "#16A34A",
    positiveText: "#15803D",
    negative: "#DC2626",
    negativeText: "#B91C1C",
    chartTier1: "rgba(223, 27, 36, 0.25)",
    chartTier2: "rgba(223, 27, 36, 0.48)",
    chartTier3: "rgba(223, 27, 36, 0.72)",
    chartTier4: "#DF1B24",
    shadowCard: "0 1px 2px rgba(17, 17, 17, 0.04), 0 8px 24px -10px rgba(17, 17, 17, 0.06)",
    shadowElevated: "0 8px 24px rgba(17, 17, 17, 0.08), 0 24px 48px -16px rgba(17, 17, 17, 0.14)",
    innerHighlight: "rgba(255, 255, 255, 0.85)",
    portraitShadowTint: "rgba(17, 17, 17, 0.18)",
    portraitHighlightTint: "rgba(223, 27, 36, 0.10)",
    themeColor: "#F5F5F3",
  },
};

export const getThemeTokens = () => THEME_TOKENS.light;
