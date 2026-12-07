import React, { useState } from "react";
import { ArrowRight, Check, Copy, ArrowUp } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { copyToClipboard } from "@/utils/helpers";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    copyToClipboard(PERSONAL_INFO.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const actionRows = [
    {
      prefix: "Email · ",
      label: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      external: false,
      hasCopy: true,
    },
    {
      prefix: "Phone · ",
      label: PERSONAL_INFO.phone,
      href: `tel:+91${PERSONAL_INFO.rawPhone}`,
      external: false,
    },
    {
      label: "LinkedIn",
      href: PERSONAL_INFO.linkedin,
      external: true,
    },
    {
      label: "GitHub",
      href: PERSONAL_INFO.github,
      external: true,
    },
    {
      label: "Resume / CV",
      href: PERSONAL_INFO.resumePath,
      external: true,
    },
  ];

  return (
    <footer
      id="contact"
      className="bg-[#0A0A0A] text-white pt-12 sm:pt-20 pb-8 overflow-hidden relative"
    >
      <div className="site-container relative">
        {/* Giant Full-Width Condensed "CONTACT" Backdrop */}
        <div
          aria-hidden="true"
          className="font-poster uppercase text-white text-[clamp(4.4rem,21.5vw,16.5rem)] leading-[0.82] tracking-[0.01em] text-center select-none pointer-events-none"
        >
          CONTACT
        </div>

        {/* Centered Floating Vivid Red Contact Card */}
        <div className="relative z-10 max-w-[540px] mx-auto -mt-6 sm:-mt-14 md:-mt-20 rounded-[22px] sm:rounded-[24px] bg-[#DF1B24] p-5 sm:p-8 md:p-9 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.75)]">
          <h2 className="font-display text-xl sm:text-[1.75rem] font-extrabold text-white tracking-tight">
            Let&apos;s build something
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-white/90 leading-relaxed">
            {PERSONAL_INFO.availableFor}
          </p>

          <div className="mt-5 sm:mt-6 space-y-2.5">
            {actionRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center rounded-xl bg-black/15 hover:bg-black/25 transition-colors px-3.5 sm:px-5 gap-2"
              >
                <a
                  href={row.href}
                  target={row.external ? "_blank" : undefined}
                  rel={row.external ? "noopener noreferrer" : undefined}
                  className="flex-1 flex items-center justify-between py-3 sm:py-3.5 text-[13px] sm:text-sm font-semibold text-white min-w-0"
                >
                  <span className="truncate">
                    {row.prefix && (
                      <span className="hidden sm:inline">{row.prefix}</span>
                    )}
                    {row.label}
                  </span>
                  {!row.hasCopy && (
                    <ArrowRight className="w-4 h-4 text-white/85 shrink-0 ml-2.5" />
                  )}
                </a>

                {row.hasCopy && (
                  <>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email address"
                      className="px-2 sm:px-2.5 py-1 rounded-md bg-black/25 hover:bg-black/40 text-[11px] font-mono text-white inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span className="hidden sm:inline">Copy</span>
                        </>
                      )}
                    </button>
                    <a
                      href={row.href}
                      aria-label="Send email"
                      className="py-3 sm:py-3.5 text-white/85 hover:text-white shrink-0"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Massive Lowercase "arjun" Display Wordmark */}
        <div
          aria-hidden="true"
          className="font-display font-extrabold text-white text-[clamp(4.8rem,22vw,14.5rem)] leading-[1.04] tracking-[-0.06em] text-center select-none pointer-events-none mt-4 sm:mt-6 pb-2"
        >
          {PERSONAL_INFO.footerWordmark}
        </div>

        {/* Clean Bottom Legal & Navigation Strip */}
        <div className="mt-6 sm:mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>&copy; 2026 {PERSONAL_INFO.name}</p>

          <div className="flex items-center gap-4">
            <span>{PERSONAL_INFO.location}, India</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Contact;
