import Image from "next/image";
import { Sheet } from "../Sheet";
import { Reveal } from "../Reveal";
import { Journey } from "../Journey";
import { profile } from "@/content/profile";

export function About({ index, total }: { index: number; total: number }) {
  const pc = profile.personalChapter;
  return (
    <Sheet
      id="about"
      index={index}
      total={total}
      label="About"
      title={<>The engineer,<br /><span className="italic text-ink-2">in section.</span></>}
      lede="Fluid and thermal sciences at the core, then defence procurement, now doctoral research at IIT Kharagpur. One thread: getting the reasoning right."
    >
      <div className="grid gap-14 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-4">
          <figure className="relative">
            {/* crop marks */}
            <span aria-hidden="true" className="absolute -left-3 -top-3 h-6 w-6 border-l border-t border-accent" />
            <span aria-hidden="true" className="absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-accent" />
            <div className="relative aspect-[378/496] w-full overflow-hidden bg-panel">
              <Image
                src="/portrait.jpg"
                alt="Portrait of Abhishek S Nair in a light green shirt against a grey studio background"
                width={756}
                height={992}
                sizes="(min-width: 768px) 30vw, 100vw"
                className="h-full w-full object-cover"
                priority={false}
              />
            </div>
            <figcaption className="mt-4 flex justify-between">
              <span className="annot">Fig. 2 · {profile.name}</span>
              <span className="annot">Scale 1:1</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="md:col-span-7 md:col-start-6">
          <div className="space-y-6 text-[1.08rem] leading-[1.75] text-ink-2">
            {profile.story.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? "display text-[1.7rem] leading-snug text-ink" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>

          {pc.approved && (
            <Reveal>
              <aside className="mt-10 border-y border-line py-6" aria-label={pc.title}>
                <p className="annot text-accent">{pc.title}</p>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-ink">{pc.text}</p>
              </aside>
            </Reveal>
          )}

          <Reveal>
            <h3 className="annot mt-16 text-ink-2">Working principles</h3>
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {profile.philosophy.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 py-5">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="text-ink">{p.title}</p>
                    <p className="mt-1 text-[0.95rem] text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-24 md:mt-32">
        <Journey />
      </Reveal>
    </Sheet>
  );
}
