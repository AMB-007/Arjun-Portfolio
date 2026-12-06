import React from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ isDark, onToggle, className = "" }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode (Ivory Stone)" : "Switch to dark mode (Midnight Slate)"}
      title={isDark ? "Light mode (Ivory Stone)" : "Dark mode (Midnight Slate)"}
      className={`w-10 h-10 inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--secondary)] hover:text-[var(--text)] hover:border-[var(--border-accent)] transition-colors cursor-pointer ${className}`}
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}

export default ThemeToggle;
