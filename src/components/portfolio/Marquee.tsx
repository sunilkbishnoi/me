import { ALL_TOOLS } from "@/data/resume";

export function ToolMarquee() {
  const items = [...ALL_TOOLS, ...ALL_TOOLS, ...ALL_TOOLS];

  return (
    <section
      aria-hidden="true"
      className="no-print relative overflow-hidden border-y border-white/10 bg-black"
    >
      <div className="marquee flex gap-10 py-5 font-mono text-[12px] tracking-[0.35em] whitespace-nowrap text-white/50">
        {items.map((tool, i) => (
          <span key={`${tool}-${i}`} className="inline-flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
            {tool.toUpperCase()}
          </span>
        ))}
      </div>
    </section>
  );
}
