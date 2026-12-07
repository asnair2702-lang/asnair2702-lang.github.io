"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { milestones } from "@/content/beyond";
import { profile } from "@/content/profile";

/** The journey drawn as a measuring scale; each year is a graduation mark. */
export function Journey() {
  const [active, setActive] = useState(milestones.length - 1);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const showPersonal = profile.personalChapter.approved;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") n = Math.min(milestones.length - 1, i + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = Math.max(0, i - 1);
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = milestones.length - 1;
    else return;
    e.preventDefault();
    setActive(n);
    refs.current[n]?.focus();
  };

  const m = milestones[active];

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <h3 className="annot text-ink-2">Journey · scale 1 year = 1 division</h3>
        <span className="annot hidden sm:inline">← → to step</span>
      </div>

      <div className="relative mt-8">
        {/* the scale */}
        <div aria-hidden="true" className="absolute inset-x-0 top-[22px] h-px bg-line-strong" />
        <div role="tablist" aria-label="Journey by year" className="relative grid" style={{ gridTemplateColumns: `repeat(${milestones.length}, minmax(0,1fr))` }}>
          {milestones.map((ms, i) => {
            const on = i === active;
            return (
              <button
                key={ms.year}
                ref={(el) => { refs.current[i] = el; }}
                role="tab"
                id={`yr-${ms.year}`}
                aria-selected={on}
                aria-controls="journey-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group flex flex-col items-start pt-1 text-left"
              >
                <span className="flex h-[42px] w-full items-center">
                  <span className={`block w-px transition-all duration-300 ${on ? "h-[42px] bg-accent" : "h-[18px] bg-line-strong group-hover:h-[28px] group-hover:bg-ink-2"}`} />
                </span>
                <span className={`mt-3 font-mono text-[11px] tracking-wider transition-colors sm:text-xs ${on ? "text-accent" : "text-muted group-hover:text-ink"}`}>
                  {ms.year}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div id="journey-panel" role="tabpanel" aria-labelledby={`yr-${m.year}`} className="mt-8 min-h-[7.5rem] border-l border-accent pl-5 md:min-h-[6rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={m.year}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25 }}
          >
            <p className="display text-4xl text-ink">{m.year}</p>
            <p className="mt-2 max-w-2xl text-ink-2">{m.text}</p>
            {showPersonal && m.personal && <p className="mt-1 max-w-2xl text-sm text-muted">{m.personal}</p>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
