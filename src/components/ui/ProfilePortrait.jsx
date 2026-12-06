import React, { useState } from "react";
import { User } from "lucide-react";

/**
 * Harmonized portrait presentation:
 * - Preserves natural facial tones while softly desaturating ~28% to belong to the slate/bronze palette.
 * - Token-driven soft-light tint (shadows toward base, highlights toward bronze).
 * - Tall crop fading seamlessly into --bg with a crisp hairline frame.
 */
export function ProfilePortrait({ className = "" }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div
        className="relative p-1.5 rounded-[20px] bg-[var(--surface)] border border-[var(--border-accent)]"
        style={{
          boxShadow: "inset 0 1px 0 var(--inner-highlight), var(--shadow-elevated)",
        }}
      >
        <div className="relative w-60 aspect-[3/4] sm:w-[272px] lg:w-[296px] rounded-[14px] overflow-hidden bg-[var(--subtle)] border border-[var(--border)]">
          {!imageError ? (
            <>
              <picture>
                <source srcSet="/images/arjun-profile.avif" type="image/avif" />
                <source srcSet="/images/arjun-profile.webp" type="image/webp" />
                <img
                  src="/images/arjun-profile.jpeg"
                  alt="Portrait of Arjun M Babu, Data Scientist and Machine Learning practitioner"
                  width={640}
                  height={853}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top saturate-[0.66] contrast-[1.03] brightness-[0.98]"
                />
              </picture>

              {/* Token-driven soft-light harmony tint: highlights toward antique bronze, shadows toward deep base */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                style={{
                  background:
                    "linear-gradient(180deg, var(--portrait-highlight-tint) 0%, transparent 45%, var(--portrait-shadow-tint) 100%)",
                }}
              />

              {/* Subtle bottom vignette blending frame cleanly into surface */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                style={{
                  background: "linear-gradient(to top, var(--bg) 0%, transparent 100%)",
                  opacity: 0.72,
                }}
              />
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[var(--muted)] bg-[var(--subtle)]">
              <User className="w-14 h-14 text-[var(--muted)] mb-2" />
              <span className="text-xs font-mono text-[var(--text)]">Arjun M Babu</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePortrait;
