"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Easter egg: press "D" to see the page as a dimensioned drawing.
 * Every block gets a construction outline; hovering shows its size.
 */
export function DrawingMode() {
  const [on, setOn] = useState(false);
  const tag = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "d" || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable='true']")) return;
      setOn((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    const toggle = () => setOn((v) => !v);
    window.addEventListener("toggle-drawing-mode", toggle);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("toggle-drawing-mode", toggle); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("drawing-mode", on);
    if (!on) return;
    const move = (e: PointerEvent) => {
      const t = !(e.target instanceof Element) ? null : e.target.closest("main h2, main h3, main p, main li, main figure, main article, main section, main button, main a");
      const el = tag.current;
      if (!el) return;
      if (!t) { el.style.opacity = "0"; return; }
      const r = t.getBoundingClientRect();
      el.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
      el.style.opacity = "1";
      el.style.transform = `translate3d(${Math.round(r.left)}px, ${Math.round(r.top - 20)}px, 0)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [on]);

  return (
    <>
      <div aria-live="polite" className="sr-only">{on ? "Drawing mode on. Press D to exit." : ""}</div>
      {on && (
        <>
          <div ref={tag} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[150] bg-cool px-1.5 py-0.5 font-mono text-[10px] text-bg opacity-0" />
          <div className="fixed bottom-4 left-1/2 z-[150] -translate-x-1/2 border border-cool bg-bg/95 font-mono text-[10px] uppercase tracking-widest text-ink-2 backdrop-blur">
            <div className="grid grid-cols-[auto_auto_auto] divide-x divide-cool/60">
              <span className="px-3 py-2 text-cool">Drawing mode</span>
              <span className="px-3 py-2">Units: CSS px</span>
              <button type="button" onClick={() => setOn(false)} className="px-3 py-2 text-ink hover:text-accent">Press D to exit</button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
