import React from "react";

export function DataLatticePoster({ isDark = false }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden opacity-45"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full max-w-[1280px] mx-auto"
        viewBox="0 0 1200 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="var(--accent)" strokeWidth="1" strokeOpacity={isDark ? "0.24" : "0.18"}>
          <line x1="760" y1="160" x2="880" y2="230" />
          <line x1="880" y1="230" x2="1010" y2="170" />
          <line x1="880" y1="230" x2="840" y2="370" />
          <line x1="840" y1="370" x2="970" y2="340" />
          <line x1="840" y1="370" x2="730" y2="430" />
          <line x1="970" y1="340" x2="1080" y2="270" />
          <line x1="730" y1="430" x2="820" y2="520" />
          <line x1="970" y1="340" x2="920" y2="490" />
          <line x1="820" y1="520" x2="920" y2="490" />
          <line x1="920" y1="490" x2="1030" y2="530" />
          <line x1="680" y1="270" x2="760" y2="160" />
          <line x1="680" y1="270" x2="730" y2="430" />
        </g>

        <g fill="var(--accent)" fillOpacity={isDark ? "0.55" : "0.42"}>
          <circle cx="760" cy="160" r="3.5" />
          <circle cx="880" cy="230" r="4" />
          <circle cx="1010" cy="170" r="3" />
          <circle cx="840" cy="370" r="3.5" />
          <circle cx="970" cy="340" r="4" />
          <circle cx="730" cy="430" r="3" />
          <circle cx="1080" cy="270" r="3.5" />
          <circle cx="820" cy="520" r="3.5" />
          <circle cx="920" cy="490" r="4" />
          <circle cx="1030" cy="530" r="3" />
        </g>

        <g fill="var(--highlight)" fillOpacity="0.85">
          <circle cx="880" cy="230" r="3" />
          <circle cx="970" cy="340" r="3" />
          <circle cx="680" cy="270" r="2.5" />
        </g>
      </svg>
    </div>
  );
}

export default DataLatticePoster;
