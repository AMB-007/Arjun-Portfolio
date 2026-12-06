import React from "react";
import { MapPin, Briefcase, GraduationCap, FileText, ArrowDownRight } from "lucide-react";
import { PERSONAL_INFO, HERO_PILLS } from "@/data/portfolioData";
import { HangingBadge } from "@/components/ui/HangingBadge";

export function Hero() {
  return (
    <section
      id="about"
      className="relative pt-16 pb-16 sm:pb-24 overflow-hidden bg-[#F5F5F3]"
    >
      {/* Top Vivid Crimson Wavy Ribbon matching the video frame */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden pointer-events-none select-none -mt-1"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-full h-[54px] sm:h-[76px] lg:h-[92px] block"
        >
          <path
            d="M0,0 L1440,0 L1440,58 C1260,18 1120,96 920,76 C730,58 630,12 440,38 C260,64 130,114 0,72 Z"
            fill="#DF1B24"
          />
        </svg>
      </div>

      <div className="site-container relative z-10 pt-2 sm:pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Swinging Hanging Red/Black Badge (Click to flip to real portrait) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start lg:pl-6 -mt-6 sm:-mt-8">
            <HangingBadge />
          </div>

          {/* Right Column: "HELLO! / A little about me" */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#DF1B24]">
              HELLO!
            </p>

            <h1 className="font-display text-[2.6rem] sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#111111] tracking-[-0.035em] leading-[1.05]">
              {PERSONAL_INFO.headlineLead}{" "}
              <span className="text-[#DF1B24]">{PERSONAL_INFO.headlineEmphasis}</span>
            </h1>

            <div className="space-y-2 max-w-2xl">
              <p className="text-sm sm:text-[15px] font-medium text-[#444444] leading-relaxed">
                {PERSONAL_INFO.role}
              </p>
              <p className="text-sm sm:text-[15px] text-[#666666] leading-relaxed">
                {PERSONAL_INFO.supportingSentence}
              </p>
            </div>

            {/* Colored-Dot Tech Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {HERO_PILLS.map((pill) => (
                <span
                  key={pill.name}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-xs font-semibold text-[#111111]"
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: pill.color }}
                  />
                  <span>{pill.name}</span>
                </span>
              ))}
            </div>

            {/* Metadata Row (Kochi · Intern · Degree) */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-[13px] font-medium text-[#666666]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#DF1B24] shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                <span>Luminar Technolab (Intern)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                <span>B.Tech CSE &apos;26 · 8 Applied Builds</span>
              </span>
            </div>

            {/* Subtle Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs px-4 py-2"
              >
                <FileText className="w-3.5 h-3.5 text-[#DF1B24]" />
                <span>View Resume (CV)</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#111111] hover:text-[#DF1B24] transition-colors px-2 py-2"
              >
                <span>Explore Featured Work</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
