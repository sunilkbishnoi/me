import type { RefObject } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CERTIFICATIONS,
  CONTACT,
  EDUCATION,
  EXPERIENCE,
  HIGHLIGHTS,
  LANGUAGES,
  MISSION,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  SECTORS,
  SKILL_GROUPS,
  TOOL_GROUPS,
  ALL_TOOLS,
} from "@/data/resume";
import { Barcode, Divider, DocBox, PerforatedEdge, Row } from "./ReceiptPrimitives";

type ReceiptResumeProps = {
  receiptRef: RefObject<HTMLDivElement | null>;
  today: string;
};

export function ReceiptResume({ receiptRef, today }: ReceiptResumeProps) {
  return (
    <div ref={receiptRef} className="receipt relative bg-white font-mono text-black">
      <PerforatedEdge position="top" />

      <div className="px-7 pt-12 pb-10 sm:px-12">
        {/* HEADER */}
        <div className="text-center">
          <div className="text-[10px] tracking-[0.35em] text-black/60">
            RESUME # SB_V2 · {today}
          </div>
          <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">SUNIL BISHNOI</h2>
          <div className="mt-3 text-[11px] tracking-[0.35em] text-black/70">
            CYBERSECURITY &amp; INFRASTRUCTURE
          </div>
          <div className="mt-2 text-[10px] tracking-[0.25em] text-black/50">
            NETWORK · DATA CENTER · IAM · CLOUD SECURITY (LEARNING)
          </div>
          <div className="mt-2 text-[10px] tracking-[0.3em] text-black/50">
            ISSUED: {today} · LOCATION: VADODARA, IN
          </div>
        </div>

        {/* PROFILE */}
        <Divider label="// PROFILE" />
        <p className="text-[12px] leading-relaxed text-black/80">{PROFILE}</p>

        {/* CONTACT */}
        <Divider label="// CONTACT" />

        <DocBox>
          {CONTACT.map((item) => (
            <Row key={item.label} k={`[${item.label}]`}>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 break-all hover:underline"
                >
                  {item.value}
                  {item.href.startsWith("http") && (
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3 shrink-0" />
                  )}
                </a>
              ) : (
                item.value
              )}
            </Row>
          ))}
        </DocBox>

        {/* EXPERIENCE */}
        <Divider label="// EXPERIENCE" />

        <div className="flex flex-col gap-4">
          {EXPERIENCE.map((exp) => (
            <DocBox key={exp.tag} title={exp.tag}>
              <Row k="[ROLE]">{exp.role}</Row>
              <Row k="[ORG]">
                {exp.orgHref ? (
                  <a
                    href={exp.orgHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-dotted"
                  >
                    {exp.org}
                    {exp.orgNote ? ` · ${exp.orgNote}` : ""}
                    <ArrowUpRight aria-hidden="true" className="h-3 w-3 shrink-0" />
                  </a>
                ) : (
                  `${exp.org}${exp.orgNote ? ` · ${exp.orgNote}` : ""}`
                )}
              </Row>
              <Row k="[SITE]">{exp.site}</Row>
              <Row k="[MODE]">{exp.mode}</Row>
              <Row k="[TIMELINE]">{exp.timeline}</Row>

              <p className="mt-3 text-[12px] leading-relaxed text-black/75">{exp.summary}</p>

              <div className="mt-3 border-t border-dashed border-black/20 pt-3">
                <div className="text-[9px] tracking-[0.3em] text-black/50">// RESPONSIBILITIES</div>
                <ul className="mt-2 flex flex-col gap-1.5 text-[12px] leading-relaxed text-black/80">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span aria-hidden="true" className="text-black/50">
                        ›
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 border-t border-dashed border-black/20 pt-3 text-[11px] leading-relaxed text-black/70">
                <span className="text-black/50">[STACK]</span> {exp.stack.join(" · ")}
              </div>
            </DocBox>
          ))}
        </div>

        {/* EDUCATION */}
        <Divider label="// EDUCATION" />

        <div className="flex flex-col gap-3">
          {EDUCATION.map((edu) => (
            <div key={edu.title} className="rounded-md border border-black p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="text-[10px] tracking-[0.3em] text-black/60">{edu.years}</div>
                <div className="text-[11px] font-bold tracking-wider">{edu.detail}</div>
              </div>
              <h3 className="mt-2 text-[13px] font-bold tracking-wide">{edu.title}</h3>
              <div className="mt-0.5 text-[12px] text-black/70">{edu.place}</div>
              <ul className="mt-2 flex flex-col gap-1 text-[11px] leading-relaxed text-black/70">
                {edu.notes.map((note) => (
                  <li key={note} className="flex gap-2">
                    <span aria-hidden="true" className="text-black/45">
                      ›
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* SECTORS */}
        <Divider label="// SECTORS IN DETAIL" />

        <div className="flex flex-col gap-3">
          {SECTORS.map((sector) => (
            <section
              key={sector.code}
              aria-label={`Sector ${sector.code}: ${sector.title}`}
              className="rounded-md border border-black p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="text-[13px] font-bold tracking-wider">
                  {sector.code} · {sector.title}
                </h3>
                <span className="text-[9px] tracking-[0.25em] text-black/55 uppercase">
                  {sector.subtitle}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-black/70 italic">
                {sector.thesis}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-black/80">{sector.body}</p>

              <div className="mt-3 text-[9px] tracking-[0.3em] text-black/50">// CAPABILITIES</div>
              <ul className="mt-1.5 flex flex-col gap-1 text-[11px] leading-relaxed text-black/80">
                {sector.capabilities.map((cap) => (
                  <li key={cap} className="flex gap-2">
                    <span aria-hidden="true" className="text-black/45">
                      ›
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 grid gap-1.5 border-t border-dashed border-black/20 pt-2.5 text-[11px] leading-relaxed text-black/75 sm:grid-cols-2">
                <div>
                  <span className="text-black/50">[TOOLS]</span> {sector.tools.join(" · ")}
                </div>
                <div>
                  <span className="text-black/50">[OUTPUT]</span> {sector.deliverables.join(" · ")}
                </div>
                <div className="sm:col-span-2">
                  <span className="text-black/50">[PRACTICE]</span> {sector.practice}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* SKILLS */}
        <Divider label="// SKILLS & CAPABILITY MATRIX" />

        <DocBox title="SKILLS_BY_AREA">
          {SKILL_GROUPS.map((skill, i) => (
            <div
              key={skill.key}
              className={i === 0 ? "" : "border-t border-dashed border-black/15 pt-2"}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="text-[12px] font-bold tracking-wider">{skill.key}</h3>
                <span className="text-[9px] tracking-[0.25em] text-black/55 uppercase">
                  {skill.level}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-black/75">{skill.note}</p>
              <p className="text-[10px] leading-relaxed tracking-wide text-black/55">
                {skill.items.join(" · ")}
              </p>
            </div>
          ))}
        </DocBox>

        {/* TOOLKIT */}
        <Divider label={`// TOOLKIT · ${ALL_TOOLS.length} TOOLS`} />

        <div className="flex flex-col gap-3">
          {TOOL_GROUPS.map((group) => (
            <div key={group.name}>
              <div className="text-[9px] tracking-[0.3em] text-black/50">{group.name}</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-black px-2 py-0.5 text-[10px] tracking-wider"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* LANGUAGES */}
        <Divider label="// LANGUAGES" />

        <DocBox>
          {LANGUAGES.map(([code, name, level]) => (
            <Row key={code} k={`[${code}]`}>
              <span className="font-bold">{name}</span>
              <span className="text-black/60"> — {level}</span>
            </Row>
          ))}
        </DocBox>

        {/* PROJECTS */}
        <Divider label="// PROJECTS & LABS" />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <div key={project.name} className="flex flex-col rounded-md border border-black p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                <h3 className="text-[12px] font-bold tracking-wider">{project.name}</h3>
                <span className="text-[9px] tracking-[0.2em] text-black/50 uppercase">
                  {project.status}
                </span>
              </div>
              <div className="mt-0.5 text-[9px] tracking-[0.22em] text-black/60">
                {project.stack}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-black/80">{project.summary}</p>

              <div className="mt-2.5 text-[9px] tracking-[0.3em] text-black/50">// BUILT</div>
              <ul className="mt-1 flex flex-col gap-1 text-[11px] leading-relaxed text-black/80">
                {project.build.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="text-black/45">
                      ›
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex-1" />

              <div className="mt-3 border-t border-dashed border-black/20 pt-2.5 text-[11px] leading-relaxed text-black/70">
                <span className="text-black/50">[OUTCOME]</span> {project.outcome}
              </div>
            </div>
          ))}
        </div>

        {/* CERTIFICATIONS */}
        <Divider label="// CERTIFICATIONS & LEARNING" />

        <div className="flex flex-col gap-2.5">
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.key} className="rounded-md border border-black p-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h3 className="text-[12px] font-bold tracking-wider">{cert.name}</h3>
                <span className="text-[9px] tracking-[0.25em] text-black/60 uppercase">
                  {cert.issuer} · {cert.status}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-black/75">{cert.detail}</p>
            </div>
          ))}
        </div>

        {/* HIGHLIGHTS */}
        <Divider label="// HIGHLIGHTS" />

        <div className="flex flex-col gap-2">
          {HIGHLIGHTS.map((highlight, i) => (
            <div
              key={i}
              className="flex gap-3 text-[11px] leading-relaxed text-black/85 sm:text-[12px]"
            >
              <span className="shrink-0 text-black/50">[{String(i + 1).padStart(2, "0")}]</span>
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        {/* MISSION */}
        <Divider label="// MISSION" />

        <div className="rounded-md border border-black bg-black p-5 text-white">
          <div className="text-[10px] tracking-[0.35em] text-white/50">// STATEMENT</div>
          <p className="mt-3 text-[12px] leading-relaxed">{MISSION}</p>
          <div className="mt-4 border-t border-white/15 pt-3">
            <div className="text-[9px] tracking-[0.35em] text-white/45">// PRINCIPLES</div>
            <ul className="mt-2 flex flex-col gap-1 text-[11px] leading-relaxed text-white/80">
              {PRINCIPLES.map((principle) => (
                <li key={principle} className="flex gap-2">
                  <span aria-hidden="true" className="text-white/40">
                    ›
                  </span>
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BARCODE */}
        <div className="mt-12 flex justify-center">
          <Barcode />
        </div>
        <div className="mt-4 text-center text-[10px] tracking-[0.3em] text-black/50">
          * THIS IS A LIVING DOCUMENT. ALWAYS LEARNING. ALWAYS SHIPPING.
        </div>
        <div className="mt-2 text-center text-[9px] tracking-[0.35em] text-black/40">
          © {new Date().getFullYear()} SUNIL BISHNOI · ALL RIGHTS RESERVED
        </div>
      </div>

      <PerforatedEdge position="bottom" />
    </div>
  );
}
