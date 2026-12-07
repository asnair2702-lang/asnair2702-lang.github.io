"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { experience, leadership } from "@/content/experience";
import { revision } from "@/content/site";

const MONTHS: Record<string, number> = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
const toM = (s: string) => {
  if (s === "Present") { const d = new Date(revision.date); return d.getUTCFullYear() * 12 + d.getUTCMonth(); }
  const [m, y] = s.split(" ");
  return Number(y) * 12 + MONTHS[m];
};
const fromM = (n: number) => `${Object.keys(MONTHS)[n % 12]} ${Math.floor(n / 12)}`;

/** Small schematic glyphs, one per role. */
function Glyph({ id }: { id: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1, vectorEffect: "non-scaling-stroke" as const };
  if (id === "bel")
    return (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        <rect x="12" y="12" width="24" height="24" {...common} />
        {[16, 22, 28, 34].map((p) => (
          <g key={p}>
            <line x1={p - 2} y1="6" x2={p - 2} y2="12" {...common} />
            <line x1={p - 2} y1="36" x2={p - 2} y2="42" {...common} />
            <line x1="6" y1={p - 2} x2="12" y2={p - 2} {...common} />
            <line x1="36" y1={p - 2} x2="42" y2={p - 2} {...common} />
          </g>
        ))}
        <circle cx="17" cy="17" r="1.5" fill="currentColor" />
      </svg>
    );
  if (id === "ccpeeps")
    return (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        {/* a routed network: depot to nodes */}
        <polyline points="8,38 18,28 30,32 40,14" {...common} />
        <polyline points="18,28 22,12 40,14" {...common} strokeDasharray="2 2" />
        <rect x="4" y="34" width="8" height="8" {...common} />
        {[[18, 28], [30, 32], [22, 12], [40, 14]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="currentColor" />)}
      </svg>
    );
  if (id === "hartree")
    return (
      <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
        <line x1="6" y1="42" x2="42" y2="42" {...common} />
        <line x1="6" y1="6" x2="6" y2="42" {...common} />
        <polyline points="8,36 16,30 22,32 30,20 40,12" {...common} />
        {[[16, 30], [22, 32], [30, 20], [40, 12]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" fill="currentColor" />)}
      </svg>
    );
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
      {/* streamlines around a cylinder */}
      <path d="M2 10 C14 10 16 8 24 8 C32 8 34 10 46 10" {...common} />
      <path d="M2 17 C12 17 15 13 24 13 C33 13 36 17 46 17" {...common} />
      <path d="M2 31 C12 31 15 35 24 35 C33 35 36 31 46 31" {...common} />
      <path d="M2 38 C14 38 16 40 24 40 C32 40 34 38 46 38" {...common} />
      <line x1="2" y1="24" x2="16" y2="24" {...common} />
      <line x1="32" y1="24" x2="46" y2="24" {...common} />
      <circle cx="24" cy="24" r="7" {...common} />
    </svg>
  );
}

export function Experience({ index, total }: { index: number; total: number }) {
  const [open, setOpen] = useState<string | null>(experience[0]?.id ?? null);

  const start = Math.min(...experience.map((e) => toM(e.start)));
  const end = Math.max(...experience.map((e) => toM(e.end))) + 1;
  const span = end - start;
  const years: number[] = [];
  for (let y = Math.ceil(start / 12); y * 12 < end; y++) years.push(y);

  return (
    <Sheet
      id="experience"
      index={index}
      total={total}
      label="Experience"
      title={<>Where the work<br /><span className="italic text-ink-2">happened.</span></>}
      lede="Doctoral research at IIT Kharagpur, preceded by a founding role at a supply-chain AI startup, defence manufacturing at BEL and an industrial research internship. Open each one for the details."
    >
      {/* Gantt: tenure to scale */}
      <Reveal>
        <figure aria-label="Tenure chart" className="mb-16 hidden md:block">
          <div className="relative border-b border-line-strong" style={{ height: `${24 + experience.length * 32}px` }}>
            {years.map((y) => (
              <div key={y} className="absolute bottom-0 top-0 border-l border-dashed border-line" style={{ left: `${((y * 12 - start) / span) * 100}%` }}>
                <span className="annot absolute -bottom-6 -translate-x-1/2">{y}</span>
              </div>
            ))}
            {[...experience].reverse().map((e, i) => {
              const l = ((toM(e.start) - start) / span) * 100;
              const w = ((toM(e.end) + 1 - toM(e.start)) / span) * 100;
              const on = open === e.id;
              return (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setOpen(e.id)}
                  className="group absolute flex h-7 items-center"
                  style={{ left: `${l}%`, width: `${w}%`, top: `${14 + i * 32}px` }}
                  aria-label={`${e.org}, ${e.start} to ${e.end}`}
                >
                  <span className={`h-full w-full border transition-colors ${on ? "border-accent bg-accent-soft" : "border-line-strong hatch group-hover:border-ink-2"}`} />
                  <span className={`absolute left-2 whitespace-nowrap font-mono text-[10.5px] ${on ? "text-accent" : "text-ink-2"}`}>{e.org}</span>
                </button>
              );
            })}
          </div>
          <figcaption className="annot mt-10">Fig. 3 · Tenure to scale, {fromM(start)} – present</figcaption>
        </figure>
      </Reveal>

      <ol className="border-t border-line">
        {experience.map((e, i) => {
          const on = open === e.id;
          return (
            <Reveal as="li" key={e.id} delay={i * 0.05} className="border-b border-line">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(on ? null : e.id)}
                  aria-expanded={on}
                  aria-controls={`xp-${e.id}`}
                  data-cursor={on ? "close" : "open"}
                  className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 py-7 text-left md:grid-cols-[10rem_1fr_14rem_auto] md:gap-8 md:py-9"
                >
                  <span className="font-mono text-xs text-muted md:order-none max-md:col-span-2">{e.start} — {e.end}</span>
                  <span className="min-w-0">
                    <span className={`display block text-[clamp(2rem,4.2vw,3.6rem)] transition-colors ${on ? "text-accent" : "text-ink group-hover:text-accent"}`}>{e.org}</span>
                    <span className="mt-1 block text-ink-2">{e.role}{e.orgFull ? ` · ${e.orgFull}` : ""}</span>
                  </span>
                  <span className="hidden text-sm text-muted md:block">{e.domain}<br />{e.location}</span>
                  <span className={`grid h-10 w-10 place-items-center border border-line-strong transition-transform duration-300 ${on ? "rotate-45 border-accent text-accent" : "text-ink-2"}`}>
                    <Plus size={16} strokeWidth={1.5} />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`xp-${e.id}`}
                    role="region"
                    aria-label={`${e.org} details`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-10 pb-12 md:grid-cols-[10rem_1fr] md:gap-8">
                      <div className="text-accent"><Glyph id={e.id} /></div>
                      <div>
                        <p className="max-w-3xl text-[1.1rem] leading-relaxed text-ink">{e.summary}</p>
                        {e.link && (
                          <a
                            href={e.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="go"
                            className="link-draw mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent"
                          >
                            {e.link.label}
                            <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                          </a>
                        )}
                        <div className="mt-10 grid gap-10 lg:grid-cols-3">
                          <div>
                            <p className="annot text-ink-2">Responsibilities</p>
                            <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-ink-2">
                              {e.responsibilities.map((r) => <li key={r} className="flex gap-3"><span className="mt-2.5 h-px w-3 shrink-0 bg-muted" aria-hidden="true" />{r}</li>)}
                            </ul>
                          </div>
                          {e.contributions.length > 0 && (
                            <div>
                              <p className="annot text-ink-2">Contributions</p>
                              <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-ink-2">
                                {e.contributions.map((r) => <li key={r} className="flex gap-3"><span className="mt-2.5 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />{r}</li>)}
                              </ul>
                            </div>
                          )}
                          <div>
                            <p className="annot text-ink-2">Tools & methods</p>
                            <ul className="mt-4 flex flex-wrap gap-2">
                              {e.tools.map((t) => <li key={t} className="border border-line-strong px-2.5 py-1 font-mono text-[11px] text-ink-2">{t}</li>)}
                            </ul>
                            {e.results && e.results.length > 0 && (
                              <>
                                <p className="annot mt-8 text-ink-2">Measured results</p>
                                <ul className="mt-3 space-y-2 text-ink">{e.results.map((r) => <li key={r}>{r}</li>)}</ul>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          );
        })}
      </ol>

      <Reveal className="mt-24">
        <h3 className="annot text-ink-2">Positions of responsibility</h3>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((l) => (
            <li key={l.role + l.org} className="border-t border-line py-5">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-ink">{l.role}</p>
                <span className="font-mono text-[11px] text-muted">{l.year}</span>
              </div>
              <p className="text-sm text-accent/90">{l.org}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{l.note}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Sheet>
  );
}
