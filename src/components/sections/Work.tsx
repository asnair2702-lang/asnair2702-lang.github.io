"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { curriculumSteps, mechatronicsModule, procurementFlow, reviewLens } from "@/content/work";

function CaseHeader({ letter, title, where }: { letter: string; title: string; where: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-b border-line pb-5">
      <span className="grid h-9 w-9 place-items-center rounded-full border border-accent font-mono text-sm text-accent">{letter}</span>
      <h3 className="display text-[clamp(1.9rem,3.4vw,2.8rem)] text-ink">{title}</h3>
      <span className="annot ml-auto">{where}</span>
    </div>
  );
}

function TopicMap() {
  const [sel, setSel] = useState(mechatronicsModule.clusters[0].id);
  const cluster = mechatronicsModule.clusters.find((c) => c.id === sel)!;
  const total = mechatronicsModule.clusters.reduce((n, c) => n + c.topics.length, 0);
  return (
    <div className="border border-line bg-bg-2/60 p-5 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="annot text-ink-2">Worked example · {mechatronicsModule.course}, {mechatronicsModule.module}</p>
        <p className="annot">{total} syllabus topics → {mechatronicsModule.clusters.length} learning blocks</p>
      </div>

      <div role="tablist" aria-label="Learning blocks" className="relative mt-8 grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-6">
        {mechatronicsModule.clusters.map((c, i) => {
          const on = c.id === sel;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={on}
              aria-controls="topic-panel"
              id={`tab-${c.id}`}
              onClick={() => setSel(c.id)}
              className={`flex min-h-[6.5rem] flex-col justify-between p-4 text-left transition-colors ${on ? "bg-accent text-accent-ink" : "bg-bg-2 text-ink hover:bg-panel"}`}
            >
              <span className={`font-mono text-[10px] tracking-widest ${on ? "text-accent-ink/70" : "text-muted"}`}>BLOCK {String(i + 1).padStart(2, "0")}</span>
              <span className="text-[0.95rem] leading-snug">{c.title}</span>
              <span className={`font-mono text-[10px] ${on ? "text-accent-ink/70" : "text-muted"}`}>{c.topics.length} topics</span>
            </button>
          );
        })}
      </div>

      <div id="topic-panel" role="tabpanel" aria-labelledby={`tab-${sel}`} className="mt-6 min-h-[5.5rem]">
        <AnimatePresence mode="wait">
          <motion.ul
            key={sel}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="flex flex-wrap gap-2"
          >
            {cluster.topics.map((t) => (
              <li key={t} className="border border-line-strong px-3 py-1.5 text-sm text-ink-2">{t}</li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
      <p className="mt-6 text-xs leading-relaxed text-muted">
        Topics are taken verbatim from the module syllabus. The grouping into blocks shows the method; it is not a record of the final session plan.
      </p>
    </div>
  );
}

export function Work({ index, total }: { index: number; total: number }) {
  return (
    <Sheet
      id="work"
      index={index}
      total={total}
      label="How I work"
      title={<>Method,<br /><span className="italic text-ink-2">not just results.</span></>}
      lede="My professional work is mostly invisible in a final deliverable: the structure, the checks, the order of operations. Here is what that looks like."
      className="bg-bg-2/40"
    >
      <div className="space-y-28">
        {/* Case A */}
        <Reveal>
          <CaseHeader letter="A" title="Turning a syllabus into a course" where="Franklin's Lectures · 2026" />
          <ol className="mt-10 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {curriculumSteps.map((s) => (
              <li key={s.k} className="bg-bg p-6">
                <span className="font-mono text-xs text-accent">{s.k}</span>
                <p className="mt-6 text-lg text-ink">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10"><TopicMap /></div>
        </Reveal>

        {/* Case B */}
        <Reveal>
          <CaseHeader letter="B" title="Buying parts for defence products" where="Bharat Electronics · 2024–26" />
          <ol className="mt-10 grid gap-6 md:grid-cols-5 md:gap-0">
            {procurementFlow.map((s, i) => (
              <li key={s.k} className="relative md:pr-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center border border-line-strong font-mono text-[11px] text-ink-2">{i + 1}</span>
                  {i < procurementFlow.length - 1 && (
                    <span aria-hidden="true" className="hidden h-px flex-1 bg-line-strong md:block">
                      <span className="float-right -mt-[3px] block h-0 w-0 border-y-[3.5px] border-l-[6px] border-y-transparent border-l-line-strong" />
                    </span>
                  )}
                </div>
                <p className="mt-5 text-lg text-ink">{s.k}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Case C */}
        <Reveal>
          <CaseHeader letter="C" title="Reviewing technical content" where="Review lens" />
          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <p className="text-[1.05rem] leading-relaxed text-ink-2 md:col-span-5">
              When I review a solution or an explanation, I check it against four questions. The fourth is the one most often missed: an answer can be right while the reasoning that reached it is not.
            </p>
            <dl className="grid grid-cols-2 gap-px bg-line md:col-span-7">
              {reviewLens.map((r, i) => (
                <div key={r.k} className="bg-bg p-5">
                  <dt className="flex items-baseline justify-between">
                    <span className="display text-3xl text-ink">{r.k}</span>
                    <span className="font-mono text-[10px] text-accent">Q{i + 1}</span>
                  </dt>
                  <dd className="mt-3 text-sm leading-relaxed text-muted">{r.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Sheet>
  );
}
