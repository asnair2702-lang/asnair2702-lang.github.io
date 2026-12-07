import { Reveal } from "./Reveal";
import { grayString } from "./Encoder";

/** A section laid out like a drawing sheet: number, title, annotation. */
export function Sheet({
  id,
  index,
  total,
  label,
  title,
  lede,
  children,
  className = "",
}: {
  id: string;
  index: number;
  total: number;
  label: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative border-t border-line ${className}`}>
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <Reveal>
          <div className="mb-12 flex items-center gap-4 md:mb-16">
            <span className="annot text-accent">Sheet {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
            <span className="h-px flex-1 bg-line" />
            <span className="annot hidden sm:inline">{label}</span>
            <span className="annot tracking-[0.25em]">{grayString(index)}</span>
          </div>
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <h2 id={`${id}-title`} className="display text-[clamp(2.75rem,7vw,6rem)] text-ink md:col-span-7">
              {title}
            </h2>
            {lede && <div className="max-w-md self-end text-[1.05rem] leading-relaxed text-ink-2 md:col-span-5 md:justify-self-end">{lede}</div>}
          </div>
        </Reveal>
        <div className="mt-16 md:mt-24">{children}</div>
      </div>
    </section>
  );
}
