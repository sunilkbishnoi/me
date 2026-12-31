import { CURRENT_SCOPE, PRINCIPLES, ROADMAP } from "@/data/resume";

export function LiveStatus() {
  return (
    <section
      id="status"
      aria-labelledby="status-heading"
      className="no-print relative scroll-mt-20 bg-black px-5 pb-24 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="font-mono text-[10px] tracking-[0.4em] text-white/50">
            — 04. CURRENT STATUS
          </p>
          <h2
            id="status-heading"
            className="mt-3 font-serif text-4xl leading-[0.95] text-white sm:text-6xl"
          >
            <span className="text-white/60 italic">what i do </span>
            <span className="font-medium">right now.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 sm:p-10 lg:col-span-2">
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.4em] text-white/50">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              CURRENTLY · LIVE STATUS
            </div>

            <h3 className="mt-5 font-serif text-3xl leading-[1.05] text-white sm:text-5xl">
              Working at <span className="text-white/70 italic">IndianOil</span> — securing
              infrastructure across <span className="italic">network, data center and IAM.</span>
            </h3>

            <p className="mt-5 max-w-2xl leading-relaxed text-white/60">
              At IndianOil Corporation Limited, Gujarat Refinery, my work sits across three
              operational domains — networking, data center operations and identity &amp; access
              management — while I build cloud security skills on top of that foundation.
            </p>

            <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {CURRENT_SCOPE.map((item) => (
                <div key={item.name} className="bg-black p-5">
                  <dt className="font-mono text-[10px] tracking-[0.3em] text-white/70 uppercase">
                    {item.name}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-white/55">{item.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-t border-white/10 pt-6">
              <h4 className="font-mono text-[10px] tracking-[0.35em] text-white/40">
                // OPERATING PRINCIPLES
              </h4>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-wider text-white/60">
                {PRINCIPLES.map((principle) => (
                  <li key={principle} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-emerald-400">
                      ▸
                    </span>
                    <span>{principle.toUpperCase()}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside
            aria-labelledby="roadmap-heading"
            className="rounded-2xl border border-white/10 bg-black p-8 font-mono"
          >
            <h3 id="roadmap-heading" className="text-[10px] tracking-[0.35em] text-white/40">
              WHAT&apos;S NEXT
            </h3>
            <ol className="mt-6 space-y-5">
              {ROADMAP.map((item) => (
                <li key={item.title} className="border-l border-white/10 pl-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-[12px] tracking-wider text-white/85">{item.title}</h4>
                    <span className="border border-emerald-400/30 px-1.5 py-0.5 text-[9px] tracking-[0.2em] text-emerald-300/80 uppercase">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed tracking-wide text-white/45">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  );
}
