import React from "react";
import { Terminal } from "lucide-react";
import { EXPERTISE_CARDS } from "@/data/portfolioData";

export function Expertise() {
  return (
    <section
      id="expertise"
      className="py-20 sm:py-28 bg-[#F5F5F3] border-t border-black/[0.06]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#DF1B24]">
              MY EXPERTISE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.1]">
              Building data-driven solutions with{" "}
              <span className="text-[#DF1B24]">code</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#666666] leading-relaxed max-w-md">
              What Arjun spends his time on across applied ML pipelines, SQL
              architectures, and Luminar Technolab analytics.
            </p>
          </div>

          {/* Right Column: 2x2 Connected Bento Cards */}
          <div className="lg:col-span-7 relative">
            {/* Subtle Dashed SVG Connector Lines (matching the video's diagram feel) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 360"
              fill="none"
              className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-0"
            >
              {/* 01 -> 02 horizontal dashed connector */}
              <path
                d="M250 86 C290 86, 310 86, 345 86"
                stroke="rgba(17,17,17,0.16)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              {/* 02 -> 03 diagonal/curved connector */}
              <path
                d="M360 150 C310 190, 260 185, 220 220"
                stroke="rgba(17,17,17,0.14)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              {/* 03 -> 04 horizontal dashed connector */}
              <path
                d="M250 274 C290 274, 310 274, 345 274"
                stroke="rgba(17,17,17,0.16)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {EXPERTISE_CARDS.map((card) => {
                const isRed = card.highlighted;
                return (
                  <div
                    key={card.number}
                    className={`rounded-[18px] p-6 transition-all duration-300 ${
                      isRed
                        ? "bg-[#DF1B24] text-white shadow-[0_22px_38px_-14px_rgba(223,27,36,0.48)] sm:-translate-y-2 border border-[#DF1B24]"
                        : "bg-white text-[#111111] border border-black/[0.08] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-black/[0.16] hover:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.09)]"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[11px] font-semibold mb-3 ${
                        isRed ? "text-white/75" : "text-[#8C8C8C]"
                      }`}
                    >
                      {card.number}
                    </span>

                    <h3
                      className={`font-display text-lg font-bold tracking-tight mb-2 flex items-center gap-2 ${
                        isRed ? "text-white" : "text-[#111111]"
                      }`}
                    >
                      {card.iconType === "terminal" && (
                        <Terminal className="w-4 h-4 text-[#DF1B24] shrink-0" />
                      )}
                      <span>{card.title}</span>
                    </h3>

                    <p
                      className={`text-xs sm:text-[13px] leading-relaxed ${
                        isRed ? "text-white/90" : "text-[#666666]"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Expertise;
