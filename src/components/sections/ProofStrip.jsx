import React from "react";
import { PROOF_METRICS } from "@/data/portfolioData";
import { CountUp } from "@/components/ui/CountUp";

/**
 * Compact verified proof strip placed immediately under the hero.
 * Uses <aside> so main landmark <section> count remains strictly 6.
 */
export function ProofStrip() {
  return (
    <aside
      aria-label="Verified model results"
      className="border-y border-[var(--border)] bg-[var(--surface)]/75"
    >
      <div className="site-container py-6 sm:py-7">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
          {PROOF_METRICS.map((item, idx) => (
            <div
              key={item.id}
              className={`flex items-baseline gap-4 ${
                idx > 0 ? "pt-5 md:pt-0 md:pl-8" : ""
              }`}
            >
              <span className="font-display text-3xl sm:text-4xl font-medium text-[var(--highlight)] tabular-nums shrink-0">
                <CountUp end={item.value} decimals={item.decimals} suffix={item.suffix} duration={650} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--text)] leading-snug">
                  {item.label}
                </p>
                <p className="text-xs font-mono text-[var(--muted)] mt-0.5 truncate">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default ProofStrip;
