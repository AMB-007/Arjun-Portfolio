import React from "react";
import { Terminal } from "lucide-react";
import { EXPERTISE_CARDS } from "@/data/portfolioData";

export function Expertise() {
  return (
    <section
      id="expertise"
      className="py-14 sm:py-20 lg:py-24 bg-[#F5F5F3] border-t border-black/[0.06]"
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
              What Arjun builds across Machine Learning, Deep Learning, Computer
              Vision, and Generative AI workflows at Luminar Technolab.
            </p>
          </div>

          {/* Right Column: Uniform 2x2 Connected White Bento Cards */}
          <div className="lg:col-span-7 relative">
            {/* Subtle Dashed SVG Connector Lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 360"
              fill="none"
              className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-0"
            >
              <path
                d="M250 86 C290 86, 310 86, 345 86"
                stroke="rgba(17,17,17,0.16)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <path
                d="M360 150 C310 190, 260 185, 220 220"
                stroke="rgba(17,17,17,0.14)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <path
                d="M250 274 C290 274, 310 274, 345 274"
                stroke="rgba(17,17,17,0.16)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {EXPERTISE_CARDS.map((card) => (
                <div
                  key={card.number}
                  className="bento-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#DF1B24]/30"
                >
                  <span className="block font-mono text-[11px] font-semibold text-[#8C8C8C] mb-3">
                    {card.number}
                  </span>

                  <h3 className="font-display text-lg font-bold tracking-tight mb-2 flex items-center gap-2 text-[#111111]">
                    {card.iconType === "terminal" && (
                      <Terminal className="w-4 h-4 text-[#DF1B24] shrink-0" />
                    )}
                    <span>{card.title}</span>
                  </h3>

                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#666666]">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Expertise;
