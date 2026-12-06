import React, { useEffect, useRef, useState } from "react";
import { X, ExternalLink } from "lucide-react";
import { CASE_STUDIES } from "@/data/caseStudiesData";

const TOC_ITEMS = [
  { id: "cs-problem", label: "01. Problem" },
  { id: "cs-approach", label: "02. Approach" },
  { id: "cs-result", label: "03. Result" },
];

export function CaseStudyModal({ project, isOpen, onClose }) {
  const scrollContainerRef = useRef(null);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const [activeToc, setActiveToc] = useState("cs-problem");

  const study = project ? CASE_STUDIES[project.id] || {} : {};

  // Keyboard Escape + Focus Trap + Scroll lock
  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement;
    document.body.style.overflow = "hidden";
    setTimeout(() => closeBtnRef.current?.focus(), 20);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  const scrollToSection = (id) => {
    setActiveToc(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!isOpen || !project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[var(--bg)]/80 backdrop-blur-sm animate-editorial-fade"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-[20px] bg-[var(--surface)] border border-[var(--border)] overflow-hidden text-left"
        style={{
          boxShadow: "inset 0 1px 0 var(--inner-highlight), var(--shadow-elevated)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-6 py-5 sm:px-8 border-b border-[var(--border)] flex items-start justify-between gap-4 bg-[var(--surface)]">
          <div>
            <p className="text-xs font-mono text-[var(--highlight-text)] font-medium mb-1">
              Case study · {project.number || study.projectNumber || "Project"}
            </p>
            <h3
              id="case-study-title"
              className="font-display text-2xl sm:text-3xl font-medium text-[var(--text)] leading-snug"
            >
              {study.title || project.title}
            </h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-11 h-11 rounded-xl bg-[var(--subtle)] border border-[var(--border)] hover:border-[var(--border-accent)] flex items-center justify-center text-[var(--secondary)] hover:text-[var(--text)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Story Body with Sticky Mini TOC */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 sm:py-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Sticky Mini TOC */}
            <aside className="md:col-span-4 md:sticky md:top-0 space-y-5">
              <nav aria-label="Case study sections" className="space-y-1 border-b md:border-b-0 md:border-l border-[var(--border)] pb-4 md:pb-0 md:pl-4 flex md:block gap-4 overflow-x-auto">
                <span className="hidden md:block text-xs font-mono text-[var(--muted)] mb-2">
                  Contents
                </span>
                {TOC_ITEMS.map((item) => {
                  const active = activeToc === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`text-left text-xs font-mono py-1.5 whitespace-nowrap cursor-pointer transition-colors block ${
                        active
                          ? "text-[var(--highlight-text)] font-medium"
                          : "text-[var(--secondary)] hover:text-[var(--text)]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>

              <div className="p-4 rounded-xl bg-[var(--subtle)]/70 border border-[var(--border)] space-y-2">
                <p className="text-xs font-mono text-[var(--muted)]">Headline result</p>
                <p className="font-display text-2xl font-medium text-[var(--highlight)]">
                  {project.bigResult}
                </p>
                <p className="text-xs text-[var(--secondary)] leading-relaxed">
                  {project.bigResultLabel}
                </p>
              </div>
            </aside>

            {/* Story Flow: Problem -> Approach -> Result */}
            <div className="md:col-span-8 space-y-10 text-base text-[var(--secondary)] leading-[1.65]">
              {/* 01. PROBLEM */}
              <section id="cs-problem" className="space-y-3 scroll-mt-6">
                <span className="text-xs font-mono text-[var(--highlight-text)] font-medium block">
                  01. Problem
                </span>
                <h4 className="font-display text-2xl font-medium text-[var(--text)]">
                  Context &amp; Analytical Objective
                </h4>
                <p>{study.problemStatement || project.problemLine}</p>
                {study.objective && <p>{study.objective}</p>}
                {study.datasetAndSource && (
                  <div className="p-4 rounded-xl bg-[var(--subtle)]/60 border border-[var(--border)] text-sm">
                    <span className="text-xs font-mono text-[var(--text)] font-medium block mb-1">
                      Dataset &amp; Source
                    </span>
                    <p>{study.datasetAndSource}</p>
                  </div>
                )}
              </section>

              {/* 02. APPROACH */}
              <section id="cs-approach" className="space-y-4 scroll-mt-6 pt-6 border-t border-[var(--border)]">
                <span className="text-xs font-mono text-[var(--highlight-text)] font-medium block">
                  02. Approach
                </span>
                <h4 className="font-display text-2xl font-medium text-[var(--text)]">
                  Methodology &amp; Model Pipeline
                </h4>
                {study.dataPreprocessing && <p className="whitespace-pre-line">{study.dataPreprocessing}</p>}
                {study.featureEngineering && <p>{study.featureEngineering}</p>}
                {study.modelSelection && <p>{study.modelSelection}</p>}

                {study.architecture?.flow && (
                  <ol className="space-y-2.5 pt-2">
                    {study.architecture.flow.map((step) => (
                      <li
                        key={step.label}
                        className="p-3.5 rounded-xl bg-[var(--subtle)]/60 border border-[var(--border)] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                      >
                        <div>
                          <span className="text-xs font-mono text-[var(--highlight-text)] font-medium mr-2">
                            {step.label}
                          </span>
                          <span className="text-sm text-[var(--text)]">{step.detail}</span>
                        </div>
                        <span className="text-xs font-mono text-[var(--muted)] shrink-0">
                          {step.tech}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}

                {study.codeSnippet && (
                  <pre className="p-4 rounded-xl bg-[var(--subtle)] border border-[var(--border)] text-xs font-mono text-[var(--text)] overflow-x-auto leading-relaxed">
                    <code>{study.codeSnippet}</code>
                  </pre>
                )}
              </section>

              {/* 03. RESULT */}
              <section id="cs-result" className="space-y-4 scroll-mt-6 pt-6 border-t border-[var(--border)]">
                <span className="text-xs font-mono text-[var(--highlight-text)] font-medium block">
                  03. Result
                </span>
                <h4 className="font-display text-2xl font-medium text-[var(--text)]">
                  Validation Metrics &amp; Takeaways
                </h4>
                <p>{study.results || project.tagline}</p>

                {study.evaluationMetrics && (
                  <div className="p-4 rounded-xl bg-[var(--subtle)]/60 border border-[var(--border)] text-xs font-mono text-[var(--text)] space-y-1.5">
                    {study.evaluationMetrics.trainPerformance && <p>{study.evaluationMetrics.trainPerformance}</p>}
                    {study.evaluationMetrics.validationPerformance && <p>{study.evaluationMetrics.validationPerformance}</p>}
                    {study.evaluationMetrics.testPerformance && <p className="text-[var(--highlight-text)] font-medium">{study.evaluationMetrics.testPerformance}</p>}
                  </div>
                )}

                {study.limitations && (
                  <p className="text-sm text-[var(--muted)]">
                    <strong className="text-[var(--secondary)] font-medium">Limitation: </strong>
                    {study.limitations}
                  </p>
                )}
              </section>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 sm:px-8 border-t border-[var(--border)] bg-[var(--subtle)]/50 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)] hover:text-[var(--accent-hover)] link-underline min-h-[44px]"
          >
            <span>Inspect source repository on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="btn-secondary text-xs min-h-[40px] px-4 py-2"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default CaseStudyModal;
