import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { achievements, certifications, education } from "@/content/education";

export function Education({ index, total }: { index: number; total: number }) {
  return (
    <Sheet
      id="education"
      index={index}
      total={total}
      label="Education & recognition"
      title={<>Foundations,<br /><span className="italic text-ink-2">on the record.</span></>}
      lede="Grades are not the point, but they are evidence of the habit behind them."
    >
      <ol className="border-t border-line">
        {education.map((e, i) => (
          <Reveal as="li" key={e.id} delay={i * 0.06} className="grid gap-6 border-b border-line py-10 md:grid-cols-12 md:gap-10 md:py-14">
            <div className="md:col-span-2">
              <p className="font-mono text-xs text-muted">{e.years}</p>
            </div>
            <div className="md:col-span-6">
              <h3 className="display text-[clamp(2rem,3.6vw,3.1rem)] text-ink">{e.institution}</h3>
              <p className="mt-2 text-ink-2">{e.degree} · {e.place}</p>
              {e.coursework.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={e.id === "iitkgp" ? "Research area" : "Core coursework"}>
                  {e.coursework.map((c) => <li key={c} className="border border-line-strong px-2.5 py-1 font-mono text-[11px] text-ink-2">{c}</li>)}
                </ul>
              )}
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="display text-[clamp(3rem,6vw,5rem)] text-accent">{e.result}</p>
              <p className="mt-1 text-sm text-ink-2">{e.distinction}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <div className="mt-24 grid gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h3 className="annot text-ink-2">Awards & achievements</h3>
          <ul className="mt-6 border-t border-line">
            {achievements.map((a) => (
              <li key={a.title} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-line py-5">
                <span className="font-mono text-xs text-accent">{a.year}</span>
                <div>
                  <p className="text-[1.05rem] text-ink">{a.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{a.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="annot text-ink-2">Certifications & training</h3>
          <ul className="mt-6 border-t border-line">
            {certifications.map((c) => (
              <li key={c.title} className="grid grid-cols-[1fr_auto] gap-4 border-b border-line py-5">
                <div>
                  <p className="text-[1.05rem] text-ink">{c.title}</p>
                  <p className="mt-1 text-sm text-muted">{c.issuer}{c.date ? ` · ${c.date}` : ""}</p>
                </div>
                {c.result && <span className="display self-center text-3xl text-ink-2">{c.result}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Sheet>
  );
}
