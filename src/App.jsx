import React, { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { useActiveSection } from "@/hooks/useActiveSection";

const SECTION_IDS = ["hero", "about", "expertise", "stack", "work", "experience", "contact"];

function NotFoundView() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#F5F5F3] text-[#111111]">
      <div className="bento-card max-w-md w-full p-8 space-y-4">
        <p className="font-mono text-xs text-[#DF1B24] font-semibold">
          Error 404 · Route not found
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">
          Page not found.
        </h1>
        <p className="text-sm text-[#666666] leading-relaxed">
          The requested path does not exist. Return to the main portfolio or open
          the printable resume.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="/" className="btn-primary text-xs">
            Return to portfolio
          </a>
          <a href="/resume.html" className="btn-secondary text-xs">
            Open resume
          </a>
        </div>
      </div>
    </div>
  );
}

export function App() {
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const activeSection = useActiveSection(SECTION_IDS, 120);

  // Redirect clean /resume route cleanly in SPA servers without cleanUrls
  useEffect(() => {
    if (pathname === "/resume" || pathname === "/resume/") {
      window.location.replace("/resume.html");
    }
  }, [pathname]);

  if (
    pathname !== "/" &&
    pathname !== "/index.html" &&
    pathname !== "/resume" &&
    pathname !== "/resume/"
  ) {
    return <NotFoundView />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#111111] antialiased relative">
      {/* Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 z-50 px-4 py-2 bg-[#111111] text-white rounded-full text-xs font-mono font-medium shadow-lg"
      >
        Skip to main content
      </a>

      {/* Adaptive Navbar (white-on-red over Hero, light stone below) */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main id="main-content" tabIndex="-1" className="flex-1 outline-none">
        <ErrorBoundary>
          <Hero />
          <About />
          <Expertise />
          <Skills />
          <Projects />
          <Experience />
        </ErrorBoundary>
      </main>

      {/* Dark Contact + Floating Red Card + Giant "arjun" Wordmark Footer */}
      <Contact />
    </div>
  );
}

export default App;
