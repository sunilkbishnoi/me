import { ALL_TOOLS, LANGUAGES, SKILL_GROUPS, TOOL_GROUPS, type SkillLevel } from "@/data/resume";

const LEVEL_SCORE: Record<SkillLevel, number> = {
  Learning: 1,
  "Hands-on": 2,
  Working: 3,
};

export function SkillsMatrix() {
  return (
    <section
      id="matrix"
      aria-labelledby="matrix-heading"
      className="no-print relative scroll-mt-20 bg-black px-5 pb-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.4em] text-white/50">
              — 03. CAPABILITY MATRIX
            </p>
            <h2
              id="matrix-heading"
              className="mt-3 font-serif text-4xl leading-[0.95] text-white sm:text-6xl"
            >
              <span className="text-white/60 italic">the stack </span>
              <span className="font-medium">behind the work.</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] tracking-[0.3em] text-white/40">
            EIGHT AREAS · {ALL_TOOLS.length} TOOLS —
            <br />
            HONEST PROFICIENCY LABELS.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {SKILL_GROUPS.map((skill) => {
                const score = LEVEL_SCORE[skill.level];
                return (
                  <li
                    key={skill.key}
                    className="flex flex-col bg-black p-5 transition-colors hover:bg-white/[0.03] sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-mono text-[12px] font-bold tracking-[0.2em] text-white">
                        {skill.key}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                        {skill.level}
                      </span>
                    </div>

                    <div aria-hidden="true" className="mt-3 flex gap-1">
                      {[1, 2, 3].map((segment) => (
                        <span
                          key={segment}
                          className={`h-1 w-7 rounded-full ${
                            segment <= score ? "bg-white/80" : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-white/65">{skill.note}</p>

                    <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.12em] text-white/45">
                      {skill.items.join(" · ").toUpperCase()}
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-white/35">
              SCALE — LEARNING · HANDS-ON (LABS / INTERNSHIP) · WORKING (DAILY PRACTICE)
            </p>
          </div>

          <aside
            aria-labelledby="toolkit-heading"
            className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-8 lg:col-span-2"
          >
            <h3
              id="toolkit-heading"
              className="font-mono text-[10px] tracking-[0.35em] text-white/40"
            >
              // TOOLKIT · {ALL_TOOLS.length} TOOLS
            </h3>

            <div className="mt-6 space-y-6">
              {TOOL_GROUPS.map((group) => (
                <div key={group.name}>
                  <h4 className="font-mono text-[10px] tracking-[0.3em] text-white/40">
                    {group.name}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className="border border-white/15 px-2 py-1 text-[11px] tracking-wide text-white/75"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <h4 className="font-mono text-[10px] tracking-[0.3em] text-white/40">LANGUAGES</h4>
              <ul className="mt-3 space-y-1.5">
                {LANGUAGES.map(([code, name, level]) => (
                  <li key={code} className="flex items-baseline gap-3 text-sm">
                    <span className="w-7 font-mono text-[10px] tracking-[0.2em] text-white/40">
                      [{code}]
                    </span>
                    <span className="font-medium text-white/85">{name}</span>
                    <span className="text-white/50">— {level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
