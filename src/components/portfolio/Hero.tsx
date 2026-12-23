import { useEffect, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import { STATS, TYPED_PHRASES } from "@/data/resume";
import { WireframeBG } from "./WireframeBG";

function useTyping(words: string[], speed = 80, pause = 1400) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const word = words[index % words.length];
    const delay = !deleting && text === word ? pause : deleting ? speed / 2 : speed;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text === word) {
          setDeleting(true);
        } else {
          setText(word.slice(0, text.length + 1));
        }
      } else if (text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length - 1));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause, reduced]);

  return reduced ? words[0] : text;
}

type HeroProps = {
  exporting: boolean;
  onExport: () => void;
  onOpenResume: () => void;
};

export function Hero({ exporting, onExport, onOpenResume }: HeroProps) {
  const typed = useTyping(TYPED_PHRASES);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  return (
    <header
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMouse({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }}
    >
      <div className="absolute inset-0">
        <WireframeBG mx={mouse.x} my={mouse.y} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(700px circle at ${mouse.x * 100}% ${mouse.y * 100}%, rgba(255,255,255,0.06), transparent 60%)`,
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="no-print absolute top-24 right-5 font-mono text-[10px] tracking-[0.3em] text-white/60 sm:right-10"
      >
        01. WHOAMI ————
      </div>
      <div
        aria-hidden="true"
        className="no-print absolute bottom-10 left-5 font-mono text-[10px] tracking-[0.3em] text-white/50 sm:left-10"
      >
        ◢ SCROLL FOR RESUME
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-32 pb-24 text-center sm:px-8">
        <p className="mb-6 font-mono text-[10px] tracking-[0.4em] text-white/60 sm:text-[11px]">
          — SUNIL BISHNOI · VADODARA, IN —
        </p>

        <h1 id="hero-heading" className="leading-[0.9] text-white">
          <span className="block font-serif text-[13vw] font-normal italic sm:text-[9vw] md:text-[7.5vw]">
            Sunil
          </span>
          <span className="block text-[11vw] font-extrabold tracking-tight sm:text-[7.5vw] md:text-[6.5vw]">
            Bishnoi <span className="font-serif font-light text-white/40 italic">— Resume</span>
          </span>
        </h1>

        <p className="mt-8 h-6 font-mono text-[11px] tracking-[0.3em] text-white/70 sm:text-xs">
          <span aria-hidden="true" className="text-white/40">
            {">"}
          </span>{" "}
          <span className="sr-only">
            Cybersecurity and infrastructure professional. Networking, data center and IAM.
          </span>
          <span aria-hidden="true">
            {typed}
            <span className="ml-1 inline-block h-3.5 w-2 animate-pulse bg-white align-middle" />
          </span>
        </p>

        <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
          Currently working with <span className="text-white">IndianOil Corporation Limited</span>{" "}
          at Gujarat Refinery, supporting networking, data center operations and IAM. Building
          toward cloud security through hands-on learning and a B.Tech CSE at ITM (SLS) Baroda
          University.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-5 text-sm font-medium text-black transition hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none"
          >
            <span>Open The Resume</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black text-white transition group-hover:translate-x-0.5">
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </button>
          <button
            type="button"
            onClick={onExport}
            disabled={exporting}
            className="inline-flex items-center gap-2 text-sm text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none disabled:opacity-60"
          >
            {exporting ? (
              "Generating…"
            ) : (
              <>
                Download as PDF
                <Download aria-hidden="true" className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        <dl
          aria-label="Quick facts"
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 font-mono backdrop-blur-sm sm:grid-cols-4"
        >
          {STATS.map(([n, k, sub]) => (
            <div
              key={k}
              className="bg-black/60 p-5 text-left transition-colors hover:bg-white/[0.06] sm:p-6"
            >
              <dt className="text-[10px] tracking-[0.3em] text-white/40">{k}</dt>
              <dd>
                <span className="mt-2 block font-serif text-3xl font-extrabold text-white italic sm:text-4xl">
                  {n}
                </span>
                <span className="mt-1 block text-[10px] tracking-[0.25em] text-white/50">
                  {sub}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
