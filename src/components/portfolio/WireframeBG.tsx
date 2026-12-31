import { useEffect, useMemo, useRef, useState } from "react";

const COLS = 28;
const ROWS = 18;
const W = 1200;
const H = 600;
const CELL_W = W / COLS;
const CELL_H = H / ROWS;

function buildGrid(t: number, mx: number, my: number): string[] {
  const pts: Array<Array<{ x: number; y: number }>> = [];

  for (let r = 0; r <= ROWS; r++) {
    const row: Array<{ x: number; y: number }> = [];
    for (let c = 0; c <= COLS; c++) {
      const baseX = c * CELL_W;
      const baseY = r * CELL_H;
      const persp = 0.25 + (r / ROWS) * 0.9;
      const cx = W / 2 + (baseX - W / 2) * persp;
      const cy = H * 0.35 + (baseY - H * 0.5) * persp;
      const wave =
        Math.sin(c * 0.45 + t * 0.9) * 10 * persp +
        Math.cos(r * 0.35 + t * 0.7 + c * 0.1) * 14 * persp;
      const px = (mx - 0.5) * 30 * persp;
      const py = (my - 0.5) * 20 * persp;
      row.push({ x: cx + px, y: cy + wave + py });
    }
    pts.push(row);
  }

  const lines: string[] = [];

  for (let r = 0; r <= ROWS; r++) {
    let d = "";
    for (let c = 0; c <= COLS; c++) {
      const p = pts[r][c];
      d += `${c === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)} `;
    }
    lines.push(d);
  }

  for (let c = 0; c <= COLS; c++) {
    let d = "";
    for (let r = 0; r <= ROWS; r++) {
      const p = pts[r][c];
      d += `${r === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)} `;
    }
    lines.push(d);
  }

  return lines;
}

export function WireframeBG({ mx, my }: { mx: number; my: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const svg = ref.current;
    let visible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" },
    );
    if (svg) observer.observe(svg);

    let raf = 0;
    let lastFrame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (visible && now - lastFrame >= 33) {
        lastFrame = now;
        setT((now - start) / 1000);
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  const lines = useMemo(() => buildGrid(t, mx, my), [t, mx, my]);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="wireframe-fade" cx="50%" cy="55%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <mask id="wireframe-mask">
          <rect width={W} height={H} fill="url(#wireframe-fade)" />
        </mask>
      </defs>
      <g mask="url(#wireframe-mask)" fill="none" stroke="#9aa6b2" strokeWidth="0.6">
        {lines.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
