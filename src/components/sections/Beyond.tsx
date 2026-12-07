import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { interests, lookingAhead, pastimes } from "@/content/beyond";

export function Beyond({ index, total }: { index: number; total: number }) {
  return (
    <Sheet
      id="beyond"
      index={index}
      total={total}
      label="Beyond the blueprint"
      title={<>Beyond the<br /><span className="italic text-ink-2">blueprint.</span></>}
      lede="What I am drawn to when no one has assigned it, and what I do away from engineering."
      className="bg-bg-2/40"
    >
      <div className="grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h3 className="annot text-ink-2">Pulled toward</h3>
          <ul className="mt-6 grid gap-px bg-line sm:grid-cols-2">
            {interests.map((it, i) => (
              <li key={it.label} className={`bg-bg p-6 ${i === interests.length - 1 && interests.length % 2 === 1 ? "sm:col-span-2" : ""}`}>
                <p className="display text-3xl text-ink">{it.label}</p>
                {it.text && <p className="mt-3 text-sm leading-relaxed text-muted">{it.text}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.08}>
          <h3 className="annot text-ink-2">Off the clock</h3>
          <ul className="mt-6 border-t border-line">
            {pastimes.map((p) => (
              <li key={p.label} className="border-b border-line py-5">
                <p className="display text-3xl text-ink">{p.label}</p>
                {p.text && <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-24">
        <figure className="border-l-2 border-accent pl-6 md:pl-10">
          <p className="annot text-accent">Next revision</p>
          <blockquote className="display mt-4 max-w-4xl text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.12] text-ink">{lookingAhead}</blockquote>
        </figure>
      </Reveal>
    </Sheet>
  );
}
