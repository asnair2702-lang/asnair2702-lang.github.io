"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { ProjectFigure } from "../ProjectFigure";
import { projects } from "@/content/projects";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 border-t border-line py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
      <dt className="annot pt-1">{label}</dt>
      <dd className="text-[0.98rem] leading-relaxed text-ink-2">{children}</dd>
    </div>
  );
}

export function Projects({ index, total }: { index: number; total: number }) {
  const [sel, setSel] = useState(projects[0].id);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = projects.find((x) => x.id === sel)!;

  const choose = (id: string) => {
    setSel(id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % projects.length : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + projects.length) % projects.length : -1;
    if (n < 0) return;
    e.preventDefault();
    setSel(projects[n].id);
    tabs.current[n]?.focus();
  };

  return (
    <Sheet
      id="projects"
      index={index}
      total={total}
      label="Projects"
      title={<>Things I built,<br /><span className="italic text-ink-2">studied, raced.</span></>}
      lede="Each project lists only what is documented: the context, the problem, my role, the approach and the outcome."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div role="tablist" aria-label="Projects" aria-orientation="vertical" className="border-t border-line">
            {projects.map((pr, i) => {
              const on = pr.id === sel;
              return (
                <button
                  key={pr.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  role="tab"
                  id={`ptab-${pr.id}`}
                  aria-selected={on}
                  aria-controls="project-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(pr.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  data-cursor="view"
                  className="group relative grid w-full grid-cols-[3.5rem_1fr] gap-3 border-b border-line py-6 text-left"
                >
                  <span aria-hidden="true" className={`absolute left-0 top-0 h-full w-px origin-top bg-accent transition-transform duration-500 ${on ? "scale-y-100" : "scale-y-0"}`} />
                  <span className={`pl-4 font-mono text-xs ${on ? "text-accent" : "text-muted"}`}>{pr.index}</span>
                  <span>
                    <span className={`block text-[1.15rem] leading-snug transition-colors ${on ? "text-ink" : "text-ink-2 group-hover:text-ink"}`}>{pr.title}</span>
                    <span className="mt-2 flex flex-wrap gap-x-3 font-mono text-[11px] text-muted">
                      <span>{pr.year}</span><span>·</span><span>{pr.role}</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div ref={panelRef} className="scroll-mt-24 lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.article
              key={p.id}
              id="project-panel"
              role="tabpanel"
              aria-labelledby={`ptab-${p.id}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <figure className="relative border border-line bg-bg-2">
                <div className="bg-grid aspect-[4/3] w-full p-4 sm:p-8">
                  <ProjectFigure kind={p.figure} />
                </div>
                {/* title block */}
                <figcaption className="grid grid-cols-[1fr_auto] border-t border-line text-[11px] sm:grid-cols-[1fr_auto_auto]">
                  <span className="px-4 py-3 text-muted">{p.figureCaption}</span>
                  <span className="hidden border-l border-line px-4 py-3 font-mono text-muted sm:block">{p.year}</span>
                  <span className="border-l border-line px-4 py-3 font-mono text-accent">{p.index}</span>
                </figcaption>
              </figure>

              <h3 className="display mt-10 text-[clamp(2rem,3.6vw,3rem)] text-ink">{p.title}</h3>
              <p className="mt-2 text-ink-2">{p.subtitle}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => <li key={t} className="border border-line-strong px-2.5 py-1 font-mono text-[11px] text-ink-2">{t}</li>)}
              </ul>

              <dl className="mt-8">
                <Field label="Role">{p.role}</Field>
                {p.context && <Field label="Context">{p.context}</Field>}
                {p.problem && <Field label="Problem">{p.problem}</Field>}
                {p.approach && p.approach.length > 0 && (
                  <Field label="Approach">
                    <ol className="space-y-2">
                      {p.approach.map((a, i) => (
                        <li key={a} className="grid grid-cols-[1.5rem_1fr]"><span className="font-mono text-[11px] text-accent">{i + 1}</span>{a}</li>
                      ))}
                    </ol>
                  </Field>
                )}
                {p.tools && p.tools.length > 0 && <Field label="Methods">{p.tools.join(" · ")}</Field>}
                {p.outcome && p.outcome.length > 0 && <Field label="Outcome"><span className="text-ink">{p.outcome.join(" ")}</span></Field>}
              </dl>
              {p.note && <p className="mt-2 border-t border-line pt-5 text-sm italic text-muted">{p.note}</p>}
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </Sheet>
  );
}
