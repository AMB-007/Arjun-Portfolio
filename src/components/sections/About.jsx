import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="site-container">
        <div className="flex items-center gap-4 mb-10 sm:mb-12">
          <span className="font-mono text-xs text-[var(--highlight-text)] font-medium">
            01 / About
          </span>
          <div className="flex-1 h-px bg-[var(--border)]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Short 3-line Intro + Inline What I Do */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-[var(--text)] font-normal tracking-tight leading-[1.16]">
              Grounded in data, focused on{" "}
              <span className="bronze-underline">measurable clarity.</span>
            </h2>

            <div className="space-y-4 editorial-measure text-[17px] sm:text-lg text-[var(--secondary)] leading-[1.65]">
              {PERSONAL_INFO.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Merged Capabilities as one clean "What I do" line */}
            <div className="pt-2">
              <p className="text-xs font-mono text-[var(--muted)] mb-2">What I do</p>
              <p className="text-base font-medium text-[var(--text)] leading-relaxed">
                {PERSONAL_INFO.whatIDo.join(" · ")}
              </p>
            </div>

            {/* Honest supporting web-tech footnote */}
            <p className="text-sm text-[var(--muted)] pt-1">
              {PERSONAL_INFO.supportingStackNote}
            </p>
          </div>

          {/* Clean Definition List of Facts */}
          <div className="lg:col-span-5">
            <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {PERSONAL_INFO.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                >
                  <dt className="text-xs font-mono text-[var(--muted)] shrink-0">
                    {fact.label}
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-[var(--text)] sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
