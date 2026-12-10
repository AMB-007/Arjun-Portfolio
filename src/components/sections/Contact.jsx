import React, { useState } from "react";
import { ArrowRight, Check, Copy, ArrowUp, MessageSquare, Send } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { copyToClipboard } from "@/utils/helpers";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    _gotcha: "",
  });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const handleCopyEmail = () => {
    copyToClipboard(PERSONAL_INFO.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Please enter your name.";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Please enter a valid email.";
    }
    if (!formData.message.trim()) errs.message = "Please enter a short message.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData._gotcha) return;
    if (!validate()) {
      setFeedback({ type: "error", text: "Please fill out all required fields." });
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setFeedback({
      type: "success",
      text: `Opening your email client to send to ${PERSONAL_INFO.email}.`,
    });
    setFormData({ name: "", email: "", message: "", _gotcha: "" });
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

            {/* Toggle Contact Form Button */}
            <button
              type="button"
              onClick={() => setFormOpen((prev) => !prev)}
              aria-expanded={formOpen}
              className="w-full flex items-center justify-between rounded-xl bg-[#111111] hover:bg-black text-white px-3.5 sm:px-5 py-3 sm:py-3.5 text-[13px] sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>{formOpen ? "Hide contact form" : "Send a message"}</span>
              </span>
              <ArrowRight
                className={`w-4 h-4 transition-transform ${
                  formOpen ? "rotate-90" : ""
                }`}
              />
            </button>
          </div>

          {/* Collapsible Contact Form */}
          {formOpen && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-4 pt-4 border-t border-white/20 space-y-3 animate-editorial-fade"
            >
              <input
                type="text"
                name="_gotcha"
                value={formData._gotcha}
                onChange={(e) => setFormData({ ...formData, _gotcha: e.target.value })}
                className="hidden"
                tabIndex="-1"
                autoComplete="off"
              />

              {feedback && (
                <p
                  role="status"
                  className="text-xs font-medium px-3 py-2 rounded-lg bg-black/25 text-white"
                >
                  {feedback.text}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name *"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/20 border border-white/25 text-xs sm:text-sm text-white placeholder-white/70 focus:outline-none focus:border-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-[11px] text-white/95">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Your email *"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/20 border border-white/25 text-xs sm:text-sm text-white placeholder-white/70 focus:outline-none focus:border-white"
                  />
                  {errors.email && (
                    <p className="mt-1 text-[11px] text-white/95">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows="3"
                  placeholder="Role details or message *"
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/20 border border-white/25 text-xs sm:text-sm text-white placeholder-white/70 focus:outline-none focus:border-white"
                />
                {errors.message && (
                  <p className="mt-1 text-[11px] text-white/95">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-neutral-100 text-[#111111] py-2.5 px-4 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send via email</span>
              </button>
            </form>
          )}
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
