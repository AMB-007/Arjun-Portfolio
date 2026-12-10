import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden text-white pt-20 sm:pt-24 pb-20 sm:pb-24 lg:pb-28"
      style={{
        background:
          "linear-gradient(128deg, #F0222A 0%, #DF1B24 52%, #B91119 100%)",
      }}
    >
      <div className="site-container relative z-10 py-5 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Main Intro & CTAs */}
          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 text-left">
            <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.035em] leading-[1.04] text-white">
              Hi, I&apos;m Arjun
            </h1>

            <p className="font-display text-xl sm:text-3xl lg:text-[2rem] font-bold tracking-[-0.02em] text-white/95">
              {PERSONAL_INFO.shortRole}
            </p>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl font-medium">
              {PERSONAL_INFO.role}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-full bg-white hover:bg-neutral-100 text-[#111111] text-xs sm:text-sm font-bold px-5 sm:px-6 py-2.5 sm:py-3 shadow-md transition-all hover:-translate-y-0.5"
              >
                View my work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/45 bg-black/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 transition-all hover:-translate-y-0.5"
              >
                Contact me
              </a>
            </div>
          </div>

          {/* Right Column: Framed ARJUN M BABU Emblem Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-[216px] sm:w-[272px] lg:w-[296px] aspect-[10/11] rounded-[24px] border-[4px] border-white bg-[#DF1B24] p-2 sm:p-2.5 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.42)] flex items-center justify-center">
              <div className="w-full h-full rounded-[16px] bg-[#DF1B24] flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 280 300"
                  className="w-full h-full"
                  role="img"
                  aria-label="Arjun M Babu Emblem"
                >
                  {/* Dark Charcoal Circle Backdrop */}
                  <circle cx="140" cy="150" r="134" fill="#1F1F1F" />

                  {/* Bold White Geometric "A" */}
                  <path
                    d="M140 16 L264 268 L194 274 L168 214 L112 214 L86 274 L16 268 Z"
                    fill="#FFFFFF"
                  />

                  {/* Inner Triangle Cutout */}
                  <polygon points="140,108 164,162 116,162" fill="#1F1F1F" />

                  {/* Inner White Triangle Badge for M */}
                  <polygon points="140,126 184,202 96,202" fill="#FFFFFF" />

                  {/* Center Bold Black "M" */}
                  <path
                    d="M120 192 L120 156 L140 176 L160 156 L160 192"
                    fill="none"
                    stroke="#111111"
                    strokeWidth="8.5"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  />

                  {/* Left Leg Black Cutout Text: ARJUN */}
                  <g transform="translate(86, 178) rotate(-63.5)">
                    <text
                      x="0"
                      y="0"
                      textAnchor="middle"
                      fill="#141414"
                      fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                      fontWeight="800"
                      fontSize="30"
                      letterSpacing="2"
                    >
                      ARJUN
                    </text>
                  </g>

                  {/* Right Leg Black Cutout Text: BABU */}
                  <g transform="translate(194, 180) rotate(63.5)">
                    <text
                      x="0"
                      y="0"
                      textAnchor="middle"
                      fill="#141414"
                      fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                      fontWeight="800"
                      fontSize="30"
                      letterSpacing="2"
                    >
                      BABU
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Curved Wave Transition into Light Stone #F5F5F3 */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 w-full overflow-hidden pointer-events-none select-none leading-none"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="w-full h-[54px] sm:h-[76px] lg:h-[92px] block"
        >
          <path
            d="M0,56 C240,14 480,10 720,48 C960,86 1220,96 1440,54 L1440,110 L0,110 Z"
            fill="#F5F5F3"
          />
        </svg>
      </div>
    </section>
  );
}

export default Hero;
