"use client";

import { Fragment, useMemo, useState } from "react";
import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { skillGroups, sources } from "@/content/skills";

type Hover = { row?: string; col?: string };

export function Expertise({ index, total }: { index: number; total: number }) {
  const [group, setGroup] = useState<string>("all");
  const [hover, setHover] = useState<Hover>({});
  const srcById = useMemo(() => Object.fromEntries(sources.map((s) => [s.id, s])), []);

  const groups = group === "all" ? skillGroups : skillGroups.filter((g) => g.id === group);
  const usedSources = useMemo(() => {
    const ids = new Set(groups.flatMap((g) => g.items.flatMap((i) => i.sources)));
    return sources.filter((s) => ids.has(s.id));
  }, [groups]);

  const capCount = skillGroups.reduce((n, g) => n + g.items.length, 0);
  const linkCount = skillGroups.reduce((n, g) => n + g.items.reduce((m, i) => m + i.sources.length, 0), 0);

  const hoverText = (() => {
    if (hover.row && hover.col) return `${hover.row} ← ${srcById[hover.col].label}: ${srcById[hover.col].detail}`;
    if (hover.col) return `${srcById[hover.col].label}: ${srcById[hover.col].detail}`;
    if (hover.row) return hover.row;
    return "Hover a row, a column or a mark to trace it.";
  })();

  return (
    <Sheet
      id="expertise"
      index={index}
      total={total}
      label="Expertise"
      title={<>Every claim,<br /><span className="italic text-ink-2">traced to a source.</span></>}
      lede={<>A requirements-traceability matrix for myself: {capCount} capabilities, {linkCount} links to evidence, and no self-rated percentages.</>}
    >
      <Reveal>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[{ id: "all", title: "All" }, ...skillGroups].map((g) => {
            const on = group === g.id;
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={on}
                onClick={() => setGroup(g.id)}
                className={`border px-3 py-1.5 text-[13px] transition-colors ${on ? "border-accent bg-accent text-accent-ink" : "border-line-strong text-ink-2 hover:border-ink-2 hover:text-ink"}`}
              >
                {g.title}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Desktop: matrix */}
      <Reveal className="mt-10 hidden md:block">
        <div className="overflow-x-auto border border-line bg-bg-2/50" onMouseLeave={() => setHover({})}>
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Capabilities and the evidence that supports each one</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 min-w-[17rem] bg-bg-2 p-4 align-bottom">
                  <span className="annot">Capability ↓ / Evidence →</span>
                </th>
                {usedSources.map((s) => (
                  <th
                    key={s.id}
                    scope="col"
                    onMouseEnter={() => setHover({ col: s.id })}
                    className={`h-36 w-11 px-1 pb-3 align-bottom transition-colors ${hover.col === s.id ? "bg-accent-soft" : ""}`}
                  >
                    <span className={`mx-auto block w-4 whitespace-nowrap font-mono text-[10.5px] [writing-mode:vertical-rl] rotate-180 ${hover.col === s.id ? "text-accent" : "text-ink-2"}`}>
                      {s.label}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((g) => (
                <Fragment key={g.id}>
                  <tr className="border-t border-line-strong">
                    <th scope="colgroup" colSpan={usedSources.length + 1} className="sticky left-0 bg-bg-2 px-4 pb-2 pt-5">
                      <span className="display text-2xl text-ink">{g.title}</span>
                      <span className="ml-3 text-sm text-muted">{g.blurb}</span>
                    </th>
                  </tr>
                  {g.items.map((c) => {
                    const rowOn = hover.row === c.name;
                    return (
                      <tr key={c.name} className={`border-t border-line transition-colors ${rowOn ? "bg-accent-soft" : ""}`}>
                        <th
                          scope="row"
                          onMouseEnter={() => setHover({ row: c.name })}
                          className={`sticky left-0 z-10 px-4 py-2.5 text-[0.92rem] font-normal ${rowOn ? "bg-[color-mix(in_srgb,var(--accent)_10%,var(--bg-2))] text-ink" : "bg-bg-2 text-ink-2"}`}
                        >
                          {c.name}
                          {c.note && <span className="ml-2 font-mono text-[10px] text-cool">{c.note}</span>}
                        </th>
                        {usedSources.map((s) => {
                          const has = c.sources.includes(s.id);
                          const on = hover.col === s.id;
                          return (
                            <td
                              key={s.id}
                              onMouseEnter={() => setHover({ row: c.name, col: s.id })}
                              className={`h-10 text-center transition-colors ${on ? "bg-accent-soft" : ""}`}
                            >
                              {has ? (
                                <span
                                  role="img"
                                  aria-label={`Evidenced by ${s.label}`}
                                  className={`mx-auto block h-2.5 w-2.5 rounded-full transition-transform ${rowOn || on ? "scale-125 bg-accent" : "bg-ink-2"}`}
                                />
                              ) : (
                                <span aria-hidden="true" className="mx-auto block h-px w-2 bg-line" />
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
        <p aria-live="polite" className="mt-4 min-h-[1.5rem] font-mono text-xs text-muted">{hoverText}</p>
      </Reveal>

      {/* Mobile: grouped list with evidence chips */}
      <div className="mt-10 space-y-12 md:hidden">
        {groups.map((g) => (
          <Reveal key={g.id}>
            <h3 className="display text-3xl text-ink">{g.title}</h3>
            <p className="mt-1 text-sm text-muted">{g.blurb}</p>
            <ul className="mt-5 border-t border-line">
              {g.items.map((c) => (
                <li key={c.name} className="border-b border-line py-4">
                  <p className="text-ink">{c.name}{c.note && <span className="ml-2 font-mono text-[10px] text-cool">{c.note}</span>}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Evidence">
                    {c.sources.map((sid) => (
                      <li key={sid} className="border border-line-strong px-2 py-0.5 font-mono text-[10.5px] text-ink-2">{srcById[sid].label}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Sheet>
  );
}
