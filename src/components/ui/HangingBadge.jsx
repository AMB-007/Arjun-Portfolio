import React, { useState } from "react";
import { RotateCw } from "lucide-react";

/**
 * Interactive Hanging Lanyard Badge matching the video's swinging black/red emblem card.
 * - Swings gently from a top circular pin + vertical string.
 * - Front side renders the bold black & red geometric ARJUN M BABU crest seen in the video.
 * - Click / Enter flips 180° in 3D to reveal Arjun's real portrait & role pass.
 */
export function HangingBadge() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative flex flex-col items-center select-none pt-2 sm:pt-4">
      {/* Top Pin + Lanyard String + Swinging Badge Container */}
      <div className="animate-lanyard-swing flex flex-col items-center">
        {/* Circular Pin / Rivet */}
        <div
          aria-hidden="true"
          className="w-3 h-3 rounded-full bg-gradient-to-b from-neutral-400 to-neutral-700 ring-2 ring-white/80 shadow-md z-20"
        />

        {/* Thin Vertical String */}
        <div
          aria-hidden="true"
          className="w-[2px] h-10 sm:h-14 bg-gradient-to-b from-neutral-500/80 via-neutral-600 to-neutral-800"
        />

        {/* Interactive 3D Flippable Lanyard Card */}
        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          aria-label={isFlipped ? "Flip badge back to graphic emblem" : "Flip badge to view Arjun's portrait"}
          className="group relative w-[224px] sm:w-[268px] lg:w-[286px] aspect-[4/5] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#DF1B24]/40 rounded-[28px] perspective-1200"
        >
          {/* Top Metallic Punch Clip on Card */}
          <div
            aria-hidden="true"
            className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-3.5 rounded-full bg-[#171717] border border-white/10 shadow-sm z-30 flex items-center justify-center"
          >
            <div className="w-7 h-1.5 rounded-full bg-neutral-600/80" />
          </div>

          <div
            className="relative w-full h-full transition-transform duration-700 preserve-3d"
            style={{
              transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* FRONT FACE: Exact Graphic Red/Black Crest Card from Video */}
            <div
              className="absolute inset-0 rounded-[28px] bg-[#141414] p-3 sm:p-3.5 backface-hidden flex flex-col"
              style={{
                boxShadow:
                  "0 28px 50px -14px rgba(0, 0, 0, 0.36), 0 12px 24px -10px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255,255,255,0.12)",
              }}
            >
              {/* Punch Slot */}
              <div
                aria-hidden="true"
                className="mx-auto mb-2 w-10 h-1.5 rounded-full bg-[#2a2a2a] border border-black/60"
              />

              {/* Red Inner Graphic Plate */}
              <div className="relative flex-1 rounded-[20px] bg-[#DF1B24] overflow-hidden flex items-center justify-center p-3">
                {/* Bold Geometric Black "A" / Crest SVG */}
                <svg
                  viewBox="0 0 260 300"
                  className="w-full h-full drop-shadow-sm"
                  role="img"
                  aria-label="Arjun M Babu Monogram Badge"
                >
                  {/* Main black angular A silhouette */}
                  <path
                    d="M130 14 L244 268 L178 274 L154 218 L106 218 L82 274 L16 268 Z"
                    fill="#141414"
                    stroke="#0A0A0A"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />

                  {/* Inner red negative cutout triangle */}
                  <polygon points="130,98 150,152 110,152" fill="#DF1B24" />

                  {/* Center white M crest */}
                  <path
                    d="M116 149 L116 121 L130 137 L144 121 L144 149"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Left diagonal white block letters: ARJUN */}
                  <g transform="translate(72, 184) rotate(-65)">
                    <text
                      x="0"
                      y="0"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                      fontWeight="800"
                      fontSize="31"
                      letterSpacing="2"
                    >
                      ARJUN
                    </text>
                  </g>

                  {/* Right diagonal white block letters: BABU */}
                  <g transform="translate(188, 186) rotate(65)">
                    <text
                      x="0"
                      y="0"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                      fontWeight="800"
                      fontSize="31"
                      letterSpacing="2"
                    >
                      BABU
                    </text>
                  </g>

                  {/* Subtle bottom technical badge pill */}
                  <rect x="70" y="238" width="120" height="24" rx="12" fill="#DF1B24" />
                  <text
                    x="130"
                    y="254"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                    fontSize="10.5"
                    letterSpacing="1.2"
                  >
                    DATA &amp; ML · '26
                  </text>
                </svg>

                {/* Subtle flip prompt on hover */}
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/75 text-white text-[10px] font-mono opacity-80 group-hover:opacity-100 transition-opacity">
                  <RotateCw className="w-2.5 h-2.5" />
                  Photo
                </span>
              </div>
            </div>

            {/* BACK FACE: Real Portrait Pass */}
            <div
              className="absolute inset-0 rounded-[28px] bg-[#141414] p-3 sm:p-3.5 backface-hidden flex flex-col"
              style={{
                transform: "rotateY(180deg)",
                boxShadow:
                  "0 28px 50px -14px rgba(0, 0, 0, 0.36), 0 12px 24px -10px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255,255,255,0.12)",
              }}
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-2 w-10 h-1.5 rounded-full bg-[#2a2a2a] border border-black/60"
              />
              <div className="relative flex-1 rounded-[20px] bg-[#DF1B24] p-2 flex flex-col overflow-hidden">
                <div className="relative flex-1 rounded-[14px] overflow-hidden bg-[#1a1a1a]">
                  {!imageError ? (
                    <picture>
                      <source srcSet="/images/arjun-profile.avif" type="image/avif" />
                      <source srcSet="/images/arjun-profile.webp" type="image/webp" />
                      <img
                        src="/images/arjun-profile.jpeg"
                        alt="Arjun M Babu — Data Scientist & Machine Learning Practitioner"
                        className="w-full h-full object-cover object-top"
                        onError={() => setImageError(true)}
                      />
                    </picture>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white font-bold text-xl">
                      Arjun M Babu
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent"
                  />
                  <div className="absolute bottom-2.5 left-3 right-3 text-left text-white">
                    <p className="text-xs font-bold tracking-tight leading-tight">Arjun M Babu</p>
                    <p className="text-[10px] font-mono text-white/80">Data Scientist · Ernakulam, Kerala</p>
                  </div>
                </div>
                <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/75 text-white text-[10px] font-mono">
                  <RotateCw className="w-2.5 h-2.5" />
                  Badge
                </span>
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

export default HangingBadge;
