"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Drafting-style cursor: a fine crosshair dot and a lagging ring. Desktop only. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const [label, setLabel] = useState("");
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, visible = false;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      if (!visible) { visible = true; rx = x; ry = y; dot.current!.style.opacity = "1"; ring.current!.style.opacity = "1"; }
      const target = (e.target instanceof Element ? e.target : null)?.closest<HTMLElement>("a, button, [data-cursor], summary, label, input, textarea, select");
      setHover(!!target && !target.matches("input, textarea"));
      setLabel(target?.dataset.cursor ?? "");
    };
    const leave = () => { visible = false; if (dot.current) dot.current.style.opacity = "0"; if (ring.current) ring.current.style.opacity = "0"; };
    const loop = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={dot} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[200] opacity-0">
        <div className="-translate-x-1/2 -translate-y-1/2">
          <div className="h-[5px] w-[5px] rounded-full bg-accent" />
        </div>
      </div>
      <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[199] opacity-0 transition-opacity">
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,border-color,background] duration-300 ${
            hover ? "h-14 w-14 border-accent bg-accent-soft" : "h-8 w-8 border-ink/30"
          }`}
        >
          {label && <span className="font-mono text-[9px] uppercase tracking-widest text-accent">{label}</span>}
        </div>
      </div>
    </>
  );
}
