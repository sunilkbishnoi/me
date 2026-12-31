import { ArrowUpRight } from "lucide-react";
import { SECTORS } from "@/data/resume";

export function FocusSectors() {
  return (
    <section
      id="sectors"
      aria-labelledby="sectors-heading"
      className="no-print relative scroll-mt-20 bg-black px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.4em] text-white/50">
              — 02. FOCUS AREAS · SECTOR DOSSIER
            </p>
            <h2
              id="sectors-heading"
              className="mt-3 font-serif text-4xl leading-[0.95] text-white sm:text-6xl"
            >
              <span className="text-white/60 italic">where i </span>
              <span className="font-medium">build confidence.</span>
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11px] tracking-[0.3em] text-white/40">
            FOUR SECTORS · ONE GOAL —
            <br />
            SHIP SECURE SYSTEMS.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-2">
          {SECTORS.map((sector) => (
            <article
              key={sector.code}
              className="group flex flex-col bg-black p-6 transition-colors duration-300 hover:bg-white hover:text-black sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.3em] text-white/40 group-hover:text-black/50">
                <span>
                  SECTOR {sector.code} · {sector.subtitle.toUpperCase()}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 opacity-0 transition group-hover:opacity-100"
                />
              </div>

              <h3 className="mt-5 font-serif text-4xl font-medium italic sm:text-5xl">
                {sector.title}
              </h3>
              <p className="mt-2 text-sm font-medium tracking-wide text-white/80 group-hover:text-black/85">
                {sector.thesis}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/65 group-hover:text-black/75">
                {sector.body}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5 group-hover:border-black/15">
                <h4 className="font-mono text-[10px] tracking-[0.35em] text-white/40 group-hover:text-black/50">
                  // CAPABILITIES
                </h4>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/75 group-hover:text-black/80">
                  {sector.capabilities.map((cap) => (
                    <li key={cap} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-mono text-white/30 group-hover:text-black/40"
                      >
                        ›
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-[10px] tracking-[0.35em] text-white/40 group-hover:text-black/50">
                  // TOOLING
                </h4>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {sector.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-white/20 px-2 py-1 font-mono text-[10px] tracking-[0.18em] text-white/70 group-hover:border-black/30 group-hover:text-black/80"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6">
                <dl className="grid gap-4 border-t border-white/10 pt-5 text-[11px] leading-relaxed text-white/55 group-hover:border-black/15 group-hover:text-black/65 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.3em] text-white/40 group-hover:text-black/50">
                      DELIVERABLES
                    </dt>
                    <dd className="mt-1.5">{sector.deliverables.join(" · ")}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.3em] text-white/40 group-hover:text-black/50">
                      IN PRACTICE
                    </dt>
                    <dd className="mt-1.5">{sector.practice}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
