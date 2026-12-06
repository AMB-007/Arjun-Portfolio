import React from "react";

const SECTIONS = [
  { id: "hero", label: "Overview" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function SectionRail({ activeSection = "hero" }) {
  return (
    <aside
      aria-label="Section indicator"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col items-end gap-3.5 z-30 pointer-events-auto"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeSection === sec.id;

        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={`Jump to ${sec.label}`}
            className="group flex items-center gap-2.5 py-1 text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
          >
            <span
              className={`text-xs font-mono transition-all duration-200 opacity-0 group-hover:opacity-100 translate-x-1.5 group-hover:translate-x-0 ${
                isActive ? "text-[var(--accent)] font-medium" : "text-[var(--muted)]"
              }`}
            >
              {sec.label}
            </span>

            <span
              className={`transition-all duration-300 rounded-full block ${
                isActive
                  ? "w-1.5 h-6 bg-[var(--highlight)]"
                  : "w-1.5 h-1.5 bg-[var(--border)] group-hover:bg-[var(--secondary)]"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}

export default SectionRail;
