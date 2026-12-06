import { useState, useEffect, useCallback } from "react";
import { DEFAULT_THEME, ENABLE_3D, getThemeTokens } from "@/config/theme.config";

function resolveIsDark(pref) {
  if (typeof window === "undefined") return false;
  if (pref === "dark") return true;
  if (pref === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function useTheme() {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_THEME;
    return localStorage.getItem("portfolio-theme") || DEFAULT_THEME;
  });

  const [isDark, setIsDark] = useState(() => resolveIsDark(theme));

  const [is3DEnabled, setIs3DEnabledState] = useState(() => {
    if (!ENABLE_3D) return false;
    if (typeof window === "undefined") return true;

    const saved = localStorage.getItem("portfolio-3d");
    if (saved !== null) return saved === "true";

    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      if (navigator.connection && navigator.connection.saveData) return false;
      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) return false;
      if (navigator.deviceMemory && navigator.deviceMemory <= 4) return false;
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) return false;
    } catch {
      return false;
    }

    return true;
  });

  const [isCursorEnabled, setIsCursorEnabledState] = useState(() => {
    if (typeof window === "undefined") return true;
    const saved = localStorage.getItem("portfolio-cursor");
    if (saved !== null) return saved === "true";
    return true;
  });

  const applyVariables = useCallback((currentDark) => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const t = getThemeTokens(currentDark);

    root.classList.toggle("dark", currentDark);
    root.classList.toggle("light", !currentDark);
    root.setAttribute("data-theme", currentDark ? "dark" : "light");

    const map = {
      "--bg": t.bg,
      "--surface": t.surface,
      "--surface-elevated": t.surfaceElevated,
      "--subtle": t.subtle,
      "--border": t.border,
      "--border-subtle": t.borderSubtle,
      "--border-accent": t.borderAccent,
      "--text": t.text,
      "--secondary": t.secondary,
      "--muted": t.muted,
      "--accent": t.accent,
      "--accent-hover": t.accentHover,
      "--accent-contrast": t.accentContrast,
      "--highlight": t.highlight,
      "--highlight-text": t.highlightText,
      "--positive": t.positive,
      "--positive-text": t.positiveText,
      "--negative": t.negative,
      "--negative-text": t.negativeText,
      "--chart-tier-1": t.chartTier1,
      "--chart-tier-2": t.chartTier2,
      "--chart-tier-3": t.chartTier3,
      "--chart-tier-4": t.chartTier4,
      "--shadow-card": t.shadowCard,
      "--shadow-elevated": t.shadowElevated,
      "--inner-highlight": t.innerHighlight,
      "--portrait-shadow-tint": t.portraitShadowTint,
      "--portrait-highlight-tint": t.portraitHighlightTint,
    };

    Object.entries(map).forEach(([k, v]) => root.style.setProperty(k, v));

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", t.themeColor);
  }, []);

  useEffect(() => {
    applyVariables(isDark);
  }, [isDark, applyVariables]);

  useEffect(() => {
    if (theme !== "system") return;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => setIsDark(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]);

  const setTheme = useCallback((newTheme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem("portfolio-theme", newTheme);
    } catch {}
    setIsDark(resolveIsDark(newTheme));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(isDark ? "light" : "dark");
  }, [isDark, setTheme]);

  const toggle3D = useCallback((forceVal) => {
    setIs3DEnabledState((prev) => {
      const next = typeof forceVal === "boolean" ? forceVal : !prev;
      try {
        localStorage.setItem("portfolio-3d", String(next));
      } catch {}
      return next;
    });
  }, []);

  const toggleCursor = useCallback((forceVal) => {
    setIsCursorEnabledState((prev) => {
      const next = typeof forceVal === "boolean" ? forceVal : !prev;
      try {
        localStorage.setItem("portfolio-cursor", String(next));
      } catch {}
      return next;
    });
  }, []);

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
    tokens: getThemeTokens(isDark),
    is3DEnabled,
    toggle3D,
    enable3DFlag: ENABLE_3D,
    isCursorEnabled,
    toggleCursor,
  };
}

export default useTheme;
