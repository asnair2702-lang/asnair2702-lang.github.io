"use client";

import { useEffect, useRef } from "react";

/**
 * Signature interaction: inviscid potential flow past a circular cylinder.
 *   u = U∞ (1 − R²(x² − y²)/r⁴),  v = −U∞ · 2R²xy / r⁴
 * The visitor's pointer is the cylinder. Particles are advected through the
 * exact analytic field; colour encodes local speed |V|/U∞ (0 → 2 at the shoulders).
 */

type Props = { className?: string; interactive?: boolean; showReadout?: boolean };

const readVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
}

export function FlowField({ className = "", interactive = true, showReadout = true }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const overlay = overlayRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const octx = overlay.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, dpr = 1;
    let N = 0;
    let px = new Float32Array(0), py = new Float32Array(0), life = new Float32Array(0);
    const cyl = { x: 0, y: 0, tx: 0, ty: 0, R: 60 };
    let pointerInside = false;
    let lastPointer = { x: 0, y: 0 };
    let raf = 0, running = false, t = 0, last = 0, lastReadout = 0;
    let colors = { bg: "#0a0b0d", ink: "#ede8de", muted: "#8f8b82", accent: "#f0a23b", line: "#383d46" };

    const U = 110; // free-stream speed, px/s

    const loadColors = () => {
      colors = {
        bg: readVar("--bg") || colors.bg,
        ink: readVar("--ink") || colors.ink,
        muted: readVar("--muted") || colors.muted,
        accent: readVar("--accent") || colors.accent,
        line: readVar("--line-strong") || colors.line,
      };
    };

    const rgba = (hex: string, a: number) => {
      const [r, g, b] = hexToRgb(hex);
      return `rgba(${r},${g},${b},${a})`;
    };

    const idleTarget = (time: number) => {
      const mobile = W < 768;
      return {
        x: W * (mobile ? 0.7 : 0.7) + Math.sin(time * 0.21) * W * 0.07,
        y: H * (mobile ? 0.78 : 0.52) + Math.sin(time * 0.33 + 1) * H * 0.08,
      };
    };

    const spawn = (i: number, anywhere: boolean) => {
      px[i] = anywhere ? Math.random() * W : -Math.random() * 40;
      py[i] = Math.random() * H;
      life[i] = 2 + Math.random() * 5;
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      overlay.width = canvas.width;
      overlay.height = canvas.height;
      overlay.style.width = `${W}px`;
      overlay.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cyl.R = Math.max(34, Math.min(78, Math.min(W, H) * 0.075));
      N = Math.round(Math.max(280, Math.min(1100, (W * H) / 1300)));
      px = new Float32Array(N); py = new Float32Array(N); life = new Float32Array(N);
      for (let i = 0; i < N; i++) spawn(i, true);
      const it = idleTarget(t);
      if (!pointerInside) { cyl.x = cyl.tx = it.x; cyl.y = cyl.ty = it.y; }
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, W, H);
      if (reduce) drawStatic();
    };

    const field = (x: number, y: number) => {
      const dx = x - cyl.x, dy = y - cyl.y;
      const r2 = dx * dx + dy * dy;
      const R2 = cyl.R * cyl.R;
      if (r2 < R2) return { u: 0, v: 0, inside: true };
      const r4 = r2 * r2;
      return {
        u: U * (1 - (R2 * (dx * dx - dy * dy)) / r4),
        v: -U * ((2 * R2 * dx * dy) / r4),
        inside: false,
      };
    };

    // The cylinder lives on its own overlay so it never smears into the trails.
    const drawCylinder = () => {
      const { x, y, R } = cyl;
      const c = octx;
      c.clearRect(0, 0, W, H);
      ctx.fillStyle = colors.bg;
      ctx.beginPath(); ctx.arc(x, y, R + 1, 0, Math.PI * 2); ctx.fill();
      c.fillStyle = colors.bg;
      c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.fill();
      c.strokeStyle = rgba(colors.ink, 0.85);
      c.lineWidth = 1.2;
      c.stroke();
      // centre lines (dash-dot, drafting convention)
      c.strokeStyle = rgba(colors.accent, 0.85);
      c.lineWidth = 1;
      c.setLineDash([10, 3, 2, 3]);
      c.beginPath();
      c.moveTo(x - R - 14, y); c.lineTo(x + R + 14, y);
      c.moveTo(x, y - R - 14); c.lineTo(x, y + R + 14);
      c.stroke();
      c.setLineDash([]);
      // stagnation points
      c.fillStyle = colors.accent;
      c.beginPath(); c.arc(x - R, y, 2.4, 0, Math.PI * 2); c.arc(x + R, y, 2.4, 0, Math.PI * 2); c.fill();
    };

    const drawStatic = () => {
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, W, H);
      const lines = Math.round(H / 16);
      for (let k = 0; k <= lines; k++) {
        let x = 0, y = (k / lines) * H;
        ctx.beginPath(); ctx.moveTo(x, y);
        for (let s = 0; s < 900 && x < W; s++) {
          const f = field(x, y);
          if (f.inside) break;
          const sp = Math.hypot(f.u, f.v) || 1;
          x += (f.u / sp) * 3; y += (f.v / sp) * 3;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = rgba(colors.muted, 0.35);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      drawCylinder();
    };

    const buckets = [
      { max: 0.7, color: () => rgba(colors.muted, 0.7) },
      { max: 1.15, color: () => rgba(colors.ink, 0.6) },
      { max: 1.5, color: () => rgba(colors.ink, 0.9) },
      { max: 99, color: () => rgba(colors.accent, 0.95) },
    ];

    const updateReadout = () => {
      const el = readoutRef.current;
      if (!el) return;
      const p = pointerInside ? lastPointer : { x: cyl.x + cyl.R * 1.6, y: cyl.y - cyl.R * 0.9 };
      const f = field(p.x, p.y);
      const s = Math.hypot(f.u, f.v) / U;
      const cp = 1 - s * s;
      const xr = (p.x - cyl.x) / cyl.R, yr = (cyl.y - p.y) / cyl.R;
      el.textContent = `x/R ${xr.toFixed(2).padStart(6)}   y/R ${yr.toFixed(2).padStart(6)}   |V|/U∞ ${s.toFixed(2)}   Cp ${cp.toFixed(2)}`;
    };

    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now; t += dt;

      if (!pointerInside) { const it = idleTarget(t); cyl.tx = it.x; cyl.ty = it.y; }
      const k = 1 - Math.pow(0.0015, dt); // smooth follow
      cyl.x += (cyl.tx - cyl.x) * k;
      cyl.y += (cyl.ty - cyl.y) * k;

      ctx.fillStyle = rgba(colors.bg, 0.09);
      ctx.fillRect(0, 0, W, H);

      const paths = buckets.map(() => new Path2D());
      for (let i = 0; i < N; i++) {
        const x0 = px[i], y0 = py[i];
        const f = field(x0, y0);
        life[i] -= dt;
        if (f.inside || x0 > W + 8 || y0 < -8 || y0 > H + 8 || life[i] <= 0) {
          spawn(i, life[i] <= 0); continue;
        }
        const x1 = x0 + f.u * dt, y1 = y0 + f.v * dt;
        px[i] = x1; py[i] = y1;
        const s = Math.hypot(f.u, f.v) / U;
        let b = 0; while (s > buckets[b].max) b++;
        paths[b].moveTo(x0, y0); paths[b].lineTo(x1, y1);
      }
      ctx.lineWidth = 1.3;
      ctx.lineCap = "round";
      for (let b = 0; b < buckets.length; b++) { ctx.strokeStyle = buckets[b].color(); ctx.stroke(paths[b]); }
      drawCylinder();

      if (now - lastReadout > 90) { updateReadout(); lastReadout = now; }
      raf = requestAnimationFrame(frame);
    };

    const start = () => { if (running || reduce) return; running = true; last = 0; raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const onPointer = (e: PointerEvent) => {
      if (!interactive || e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      pointerInside = inside;
      if (inside) { cyl.tx = x; cyl.ty = y; lastPointer = { x, y }; if (reduce) { cyl.x = x; cyl.y = y; drawStatic(); updateReadout(); } }
    };
    const onLeave = () => { pointerInside = false; };

    // Touch: tap/drag moves the cylinder without blocking scroll.
    const onTouch = (e: TouchEvent) => {
      if (!interactive) return;
      const tch = e.touches[0]; if (!tch) return;
      const rect = canvas.getBoundingClientRect();
      cyl.tx = tch.clientX - rect.left; cyl.ty = tch.clientY - rect.top;
    };

    loadColors();
    resize();
    updateReadout();

    const ro = new ResizeObserver(resize); ro.observe(wrap);
    const io = new IntersectionObserver(([en]) => (en.isIntersecting && !document.hidden ? start() : stop()), { threshold: 0 });
    io.observe(wrap);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    wrap.addEventListener("touchstart", onTouch, { passive: true });
    wrap.addEventListener("touchmove", onTouch, { passive: true });
    const mo = new MutationObserver(() => { loadColors(); ctx.fillStyle = colors.bg; ctx.fillRect(0, 0, W, H); if (reduce) drawStatic(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      stop(); ro.disconnect(); io.disconnect(); mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("touchstart", onTouch);
      wrap.removeEventListener("touchmove", onTouch);
    };
  }, [interactive]);

  return (
    <div ref={wrapRef} className={`overflow-hidden ${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <canvas ref={canvasRef} aria-hidden="true" className="block" />
      <canvas ref={overlayRef} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 block" />
      {showReadout && (
        <div
          ref={readoutRef}
          aria-hidden="true"
          className="pointer-events-none absolute right-10 top-[7.5rem] hidden whitespace-pre font-mono text-[10.5px] tracking-wider text-muted lg:block"
        />
      )}
    </div>
  );
}
