import React, { useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { PROJECTS_DATA } from "@/data/projects";
import { CASE_STUDIES } from "@/data/caseStudiesData";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { CaseStudyModal } from "./CaseStudyModal";

function getLanguageDotColor(tags = []) {
  const primary = (tags[0] || "").toLowerCase();
  if (primary.includes("python")) return "#3776AB";
  if (primary.includes("mysql") || primary.includes("sql")) return "#DF1B24";
  if (primary.includes("javascript")) return "#EAB308";
  return "#111111";
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? PROJECTS_DATA : PROJECTS_DATA.slice(0, 6);

  return (
    <section
      id="work"
      className="py-14 sm:py-20 lg:py-24 bg-[#F5F5F3] border-t border-black/[0.06]"
    >
      <div className="site-container">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#DF1B24] mb-3">
              FEATURED WORK
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.1]">
              Projects that define my{" "}
              <span className="text-[#DF1B24]">journey</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#666666]">
              Curated from{" "}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#111111] hover:text-[#DF1B24] underline decoration-black/20 underline-offset-4 transition-colors"
              >
                github.com/{PERSONAL_INFO.githubUsername}
              </a>{" "}
              with verified accuracy metrics &amp; interactive case studies.
            </p>
          </div>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs self-start sm:self-auto"
          >
            <span>All GitHub Repos</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 3x2 Numbered White Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProjects.map((project) => {
            const hasCaseStudy = Boolean(CASE_STUDIES[project.id]);
            const dotColor = getLanguageDotColor(project.tags);

            return (
              <article
                key={project.id}
                className="bento-card p-6 flex flex-col justify-between gap-6 group hover:-translate-y-1"
              >
                <div className="space-y-3">
                  {/* Top Row: Number Index + Verified Metric Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#8C8C8C]">
                      {project.number}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DF1B24]/[0.08] text-[#C8151D] font-mono text-[11px] font-semibold">
                      {project.bigResult}
                    </span>
                  </div>

                  {/* Clean Project Title */}
                  <h3 className="font-display text-lg font-bold text-[#111111] tracking-tight leading-snug group-hover:text-[#DF1B24] transition-colors">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4 decoration-[#DF1B24]/40"
                    >
                      {project.title}
                    </a>
                  </h3>

                  {/* Concise Description */}
                  <p className="text-xs sm:text-[13px] text-[#666666] leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                {/* Bottom Card Footer: Stack + Case Study / Live / GitHub Links */}
                <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-x-2 gap-y-2 text-xs">
                  <div className="inline-flex items-center gap-2 font-medium text-[#525252] min-w-0">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: dotColor }}
                    />
                    <span className="truncate">
                      {project.tags.slice(0, 2).join(" · ")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {hasCaseStudy && (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1 font-semibold text-[#DF1B24] hover:text-[#111111] transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Case study</span>
                      </button>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live app for ${project.title}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#111111] hover:text-[#DF1B24] transition-colors"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1 font-semibold text-[#111111] hover:text-[#DF1B24] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Toggle for remaining projects */}
        {PROJECTS_DATA.length > 6 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-secondary text-xs"
            >
              <span>
                {showAll
                  ? "Show top 6 featured projects"
                  : `Show all ${PROJECTS_DATA.length} projects (+${PROJECTS_DATA.length - 6} more)`}
              </span>
              {showAll ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Detailed Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default Projects;
