import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { EXPERIENCE_TIMELINE, PRIOR_SCHOOLING } from "@/data/portfolioData";

export function Experience() {
  const [showFullTimeline, setShowFullTimeline] = useState(false);

  const primaryItems = EXPERIENCE_TIMELINE.slice(0, 3);
  const additionalItems = EXPERIENCE_TIMELINE.slice(3);

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 bg-[#F5F5F3] border-t border-black/[0.06]"
    >
      <div className="site-container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#DF1B24] mb-3">
              EXPERIENCE &amp; EDUCATION
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.1]">
              Background &amp;{" "}
              <span className="text-[#DF1B24]">credentials</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowFullTimeline((prev) => !prev)}
            className="btn-secondary text-xs self-start sm:self-auto"
          >
            <span>
              {showFullTimeline
                ? "Hide extra certifications"
                : `View certifications & NSS (+${additionalItems.length})`}
            </span>
            {showFullTimeline ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* 3 Primary Milestone Cards matching the clean bento look */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {primaryItems.map((item, idx) => (
            <div key={item.id} className="bento-card p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#8C8C8C]">
                    0{idx + 1} · {item.type}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold ${
                      item.status === "Current role" || item.status === "In progress"
                        ? "bg-[#DF1B24]/10 text-[#C8151D]"
                        : "bg-[#F5F5F3] text-[#525252]"
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-[#111111] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-[#525252]">
                  {item.organization}
                </p>
                <p className="text-xs sm:text-[13px] text-[#666666] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Optional Additional Certifications & Volunteering */}
        {showFullTimeline && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-editorial-fade">
            {additionalItems.map((item) => (
              <div key={item.id} className="bento-card p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[#DF1B24] uppercase">
                    {item.type}
                  </span>
                  <span className="font-mono text-[10px] text-[#737373]">
                    {item.period}
                  </span>
                </div>
                <h4 className="font-display text-sm font-bold text-[#111111] leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-[#666666]">{item.organization}</p>
              </div>
            ))}
          </div>
        )}

        <p className="mt-6 text-xs font-mono text-[#737373]">{PRIOR_SCHOOLING}</p>
      </div>
    </section>
  );
}

export default Experience;
