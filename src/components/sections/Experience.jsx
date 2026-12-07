import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/portfolioData";

export function Experience() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section
      id="experience"
      className="py-14 sm:py-20 bg-[#F5F5F3] border-t border-black/[0.06]"
    >
      <div className="site-container">
        <div className="mb-10">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#DF1B24] mb-3">
            EXPERIENCE, EDUCATION &amp; CERTIFICATIONS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.1]">
            Background &amp;{" "}
            <span className="text-[#DF1B24]">credentials</span>
          </h2>
        </div>

        {/* Clean 3-Card Bento Grid matching Updated Resume */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EXPERIENCE_TIMELINE.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const hasDetails = item.details && item.details.length > 0;

            return (
              <div
                key={item.id}
                className="bento-card p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#8C8C8C]">
                      0{idx + 1} · {item.type}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold ${
                        item.type === "Internship"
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

                  {isExpanded && hasDetails && (
                    <ul className="pt-2 border-t border-black/[0.06] space-y-1.5 text-xs text-[#525252] list-disc pl-4 leading-relaxed">
                      {item.details.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {hasDetails && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId((prev) => (prev === item.id ? null : item.id))
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#DF1B24] hover:text-[#111111] transition-colors self-start cursor-pointer"
                  >
                    <span>{isExpanded ? "Hide details" : "View highlights"}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;
