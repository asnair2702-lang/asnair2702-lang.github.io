import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { procurementFlow, reviewLens } from "@/content/work";

function CaseHeader({ letter, title, where }: { letter: string; title: string; where: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-b border-line pb-5">
      <span className="grid h-9 w-9 place-items-center rounded-full border border-accent font-mono text-sm text-accent">{letter}</span>
      <h3 className="display text-[clamp(1.9rem,3.4vw,2.8rem)] text-ink">{title}</h3>
      <span className="annot ml-auto">{where}</span>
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
          <CaseHeader letter="A" title="Buying parts for defence products" where="Bharat Electronics · 2024–26" />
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

        {/* Case B */}
        <Reveal>
          <CaseHeader letter="B" title="Checking the reasoning" where="Review lens" />
          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <p className="text-[1.05rem] leading-relaxed text-ink-2 md:col-span-5">
              When I check a derivation, a simulation or a technical report, I test it against four questions. The fourth is the one most often missed: an answer can be right while the reasoning that reached it is not.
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
