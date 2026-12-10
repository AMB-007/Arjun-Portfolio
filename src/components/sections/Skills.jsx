import React, { useState } from "react";
import { SKILL_GROUPS, LEARNING_SKILLS } from "@/data/portfolioData";

export function Skills() {
  const [activeSkill, setActiveSkill] = useState({
    groupId: null,
    name: null,
    usedIn: null,
  });

  return (
    <section
      id="stack"
      className="py-14 sm:py-20 lg:py-24 bg-[#F5F5F3] border-t border-black/[0.06]"
    >
      <div className="site-container">
        <div className="mb-10 sm:mb-12">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#DF1B24] mb-3">
            TECHNICAL STACK
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.1]">
            Technologies I <span className="text-[#DF1B24]">work with</span>
          </h2>
        </div>

        {/* Clean White Bento Cards matching the video's Frontend / Data & AI boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_GROUPS.map((group) => {
            const isGroupActive = activeSkill.groupId === group.id;

            return (
              <div
                key={group.id}
                className="bento-card p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#111111] tracking-tight">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[#8C8C8C]">
                      {group.skills.length} tools
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const isThisActive =
                        isGroupActive && activeSkill.name === skill.name;

                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() =>
                            setActiveSkill({
                              groupId: group.id,
                              name: skill.name,
                              usedIn: skill.usedIn,
                            })
                          }
                          onMouseLeave={() =>
                            setActiveSkill({ groupId: null, name: null, usedIn: null })
                          }
                          onFocus={() =>
                            setActiveSkill({
                              groupId: group.id,
                              name: skill.name,
                              usedIn: skill.usedIn,
                            })
                          }
                          onBlur={() =>
                            setActiveSkill({ groupId: null, name: null, usedIn: null })
                          }
                          onClick={() =>
                            setActiveSkill((prev) =>
                              prev.groupId === group.id && prev.name === skill.name
                                ? { groupId: null, name: null, usedIn: null }
                                : {
                                    groupId: group.id,
                                    name: skill.name,
                                    usedIn: skill.usedIn,
                                  }
                            )
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1B24]/40 ${
                            isThisActive
                              ? "bg-[#DF1B24] text-white"
                              : "bg-[#F5F5F3] text-[#222222] hover:bg-[#ECECE8]"
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Subtle per-skill project attribution line */}
                <p className="min-h-[1.5rem] pt-2 border-t border-black/[0.06] text-[11px] font-mono text-[#737373] leading-relaxed">
                  {isGroupActive ? (
                    <>
                      <span className="text-[#DF1B24] font-semibold">
                        {activeSkill.name}:
                      </span>{" "}
                      {activeSkill.usedIn}
                    </>
                  ) : (
                    <span>Hover or tap a tool to see applied projects</span>
                  )}
                </p>
              </div>
            );
          })}
        </div>

        {/* Muted Learning Line for skills not yet backed by a repo project */}
        {LEARNING_SKILLS?.length > 0 && (
          <p className="mt-6 text-xs font-mono text-[#737373] leading-relaxed">
            <span className="font-semibold text-[#525252]">Learning:</span>{" "}
            {LEARNING_SKILLS.join(" · ")}
          </p>
        )}
      </div>
    </section>
  );
}

export default Skills;
