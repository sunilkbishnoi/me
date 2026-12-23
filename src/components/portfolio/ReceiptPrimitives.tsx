import type { ReactNode } from "react";

export function PerforatedEdge({ position }: { position: "top" | "bottom" }) {
  const flip = position === "bottom";
  return (
    <svg
      viewBox="0 0 100 6"
      preserveAspectRatio="none"
      className="block h-3 w-full text-white"
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden="true"
    >
      <polygon
        points="0,6 2,0 4,6 6,0 8,6 10,0 12,6 14,0 16,6 18,0 20,6 22,0 24,6 26,0 28,6 30,0 32,6 34,0 36,6 38,0 40,6 42,0 44,6 46,0 48,6 50,0 52,6 54,0 56,6 58,0 60,6 62,0 64,6 66,0 68,6 70,0 72,6 74,0 76,6 78,0 80,6 82,0 84,6 86,0 88,6 90,0 92,6 94,0 96,6 98,0 100,6"
        fill="white"
      />
    </svg>
  );
}

export function Divider({ label }: { label: string }) {
  return (
    <div className="my-7 flex items-center gap-3">
      <span className="font-mono text-[10px] tracking-[0.35em] whitespace-nowrap text-black/60">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="h-px flex-1"
        style={{
          backgroundImage: "repeating-linear-gradient(90deg, #000 0 4px, transparent 4px 8px)",
        }}
      />
    </div>
  );
}

export function DocBox({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="relative flex flex-col gap-1.5 rounded-md border border-black p-4 sm:p-5">
      {title && (
        <span className="absolute -top-2 left-3 bg-white px-2 font-mono text-[9px] tracking-[0.35em] text-black/70">
          {title}
        </span>
      )}
      {children}
    </div>
  );
}

export function Row({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 text-[12px] leading-relaxed">
      <span className="w-[100px] shrink-0 text-black/60">{k}</span>
      <span className="flex-1 break-words">{children}</span>
    </div>
  );
}

export function Barcode() {
  const bars = Array.from({ length: 50 }, (_, i) => {
    const w = (i * 9301 + 49297) % 233280;
    return ((w / 233280) * 4 + 1) | 0;
  });
  return (
    <div className="text-center">
      <div className="flex h-12 items-end justify-center gap-[2px]" aria-hidden="true">
        {bars.map((w, i) => (
          <span key={i} className="bg-black" style={{ width: `${w}px`, height: "100%" }} />
        ))}
      </div>
      <div className="mt-2 font-mono text-[10px] tracking-[0.4em] text-black/70">
        SB · 9687055205 · CSN
      </div>
    </div>
  );
}
