import React, { useState, useEffect } from "react";
import { Menu, X, FileText } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ activeSection = "about" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        isScrolled
          ? "h-14 bg-[#F5F5F3]/92 backdrop-blur-md border-b border-black/[0.08] shadow-[0_1px_12px_rgba(0,0,0,0.04)]"
          : "h-16 bg-white/85 backdrop-blur-md border-b border-black/[0.06]"
      }`}
    >
      <div className="site-container h-full flex items-center justify-between gap-4">
        {/* Left Brand Wordmark: "Arjun." */}
        <a
          href="#about"
          className="text-xl font-extrabold tracking-[-0.04em] text-[#111111] hover:text-[#DF1B24] transition-colors shrink-0"
        >
          {PERSONAL_INFO.brandMark}
        </a>

        {/* Center Navigation Links: About · Expertise · Work · Contact */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#111111] font-semibold"
                    : "text-[#555555] hover:text-[#111111]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA: Solid Black Rounded Pill "Hire me" */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#111111] hover:bg-[#DF1B24] text-white text-xs sm:text-sm font-semibold px-5 py-2 min-h-[38px] transition-colors shadow-sm"
          >
            Hire me
          </a>
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#111111] text-white text-xs font-semibold px-4 py-2"
          >
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white border border-black/10 text-[#111111] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="md:hidden fixed inset-x-0 top-14 bottom-0 bg-[#F5F5F3] border-t border-black/10 p-6 flex flex-col justify-between animate-editorial-fade z-50 overflow-y-auto"
        >
          <div className="divide-y divide-black/10 pt-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between min-h-[52px] text-2xl font-bold tracking-tight text-[#111111] hover:text-[#DF1B24] py-3 transition-colors"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>

          <div className="pt-6 pb-4 border-t border-black/10">
            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full justify-center text-sm"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume (CV)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
