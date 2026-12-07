"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ProjectFigure as Kind } from "@/content/projects";

const stroke = { fill: "none", stroke: "var(--ink-2)", strokeWidth: 1, vectorEffect: "non-scaling-stroke" as const };
const thin = { ...stroke, stroke: "var(--line-strong)" };
const label = "font-mono text-[9px] tracking-widest uppercase";

function BallMill() {
  const reduce = useReducedMotion();
  const cx = 200, cy = 150, R = 105;
  // packed charge below an inclined free surface (carried up on the rising side)
  const charge: [number, number][] = [];
  const d = 15;
  for (let row = 0; row < 16; row++) {
    const y = cy + R - 9 - row * d * 0.866;
    for (let col = -8; col <= 8; col++) {
      const x = cx + col * d + (row % 2 ? d / 2 : 0);
      const inside = Math.hypot(x - cx, y - cy) < R - 9;
      const belowSurface = y > cy + 18 - 0.55 * (x - cx);
      if (inside && belowSurface) charge.push([x, y]);
    }
  }
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="Diagram of a generic ball mill: a rotating chamber with grinding media cascading from the shoulder to the toe">
      <motion.g
        style={{ originX: `${cx}px`, originY: `${cy}px` }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
      >
        <circle cx={cx} cy={cy} r={R} {...stroke} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <line key={i} x1={cx + R * Math.cos(a)} y1={cy + R * Math.sin(a)} x2={cx + (R - 8) * Math.cos(a)} y2={cy + (R - 8) * Math.sin(a)} {...stroke} />;
        })}
      </motion.g>
      <circle cx={cx} cy={cy} r={R + 8} {...thin} strokeDasharray="2 4" />
      {charge.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill="var(--panel)" stroke="var(--ink-2)" strokeWidth="1" />
      ))}
      {/* cataracting balls */}
      {[0, 1, 2].map((k) => (
        <motion.circle
          key={k}
          r="7"
          fill="var(--accent)"
          initial={{ cx: cx + 62, cy: cy - 70 }}
          animate={reduce ? undefined : { cx: [cx + 62, cx + 20, cx - 40, cx - 62], cy: [cy - 70, cy - 82, cy - 30, cy + 62] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: k * 0.55, ease: "easeIn" }}
        />
      ))}
      {/* centre lines */}
      <line x1={cx - R - 20} y1={cy} x2={cx + R + 20} y2={cy} stroke="var(--accent)" strokeWidth="0.8" strokeDasharray="10 3 2 3" />
      <line x1={cx} y1={cy - R - 20} x2={cx} y2={cy + R + 20} stroke="var(--accent)" strokeWidth="0.8" strokeDasharray="10 3 2 3" />
      {/* rotation arrow */}
      <path d={`M ${cx + R + 18} ${cy + 40} A ${R + 18} ${R + 18} 0 0 0 ${cx + R + 18} ${cy - 40}`} {...stroke} />
      <path d={`M ${cx + R + 13} ${cy - 34} L ${cx + R + 18} ${cy - 42} L ${cx + R + 24} ${cy - 34}`} {...stroke} />
      <text x={cx + R + 28} y={cy + 4} className="font-mono text-[13px]" fill="var(--ink-2)">ω</text>
      <text x={cx + R - 10} y={cy - 62} className={label} fill="var(--muted)">Shoulder</text>
      <text x={cx - R - 6} y={cy + 78} textAnchor="end" className={label} fill="var(--muted)">Toe</text>
    </svg>
  );
}

function Runaway() {
  const reduce = useReducedMotion();
  const steps = ["Abuse: heat, overcharge, damage", "Anode SEI breaks down", "Separator melts", "Internal short circuit", "Electrolyte & cathode decompose", "More heat released"];
  const cx = 200, cy = 150, R = 112;
  const pts = steps.map((_, i) => {
    const a = -Math.PI / 2 + (i / steps.length) * Math.PI * 2;
    return [cx + R * Math.cos(a), cy + R * 0.92 * Math.sin(a)] as const;
  });
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="Diagram of the thermal runaway chain in a lithium-ion cell: abuse leads to SEI breakdown, separator melting, internal short, electrolyte and cathode decomposition and more heat, which feeds back into the loop">
      <ellipse cx={cx} cy={cy} rx={R} ry={R * 0.92} {...thin} strokeDasharray="3 4" />
      <motion.circle
        r="5"
        fill="var(--accent)"
        animate={reduce ? undefined : { cx: [...pts.map((p) => p[0]), pts[0][0]], cy: [...pts.map((p) => p[1]), pts[0][1]] }}
        initial={{ cx: pts[0][0], cy: pts[0][1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="4" fill="var(--bg)" stroke="var(--ink-2)" />
          <text x={x + (x >= cx ? 10 : -10)} y={y + 3} textAnchor={x >= cx ? "start" : "end"} className="text-[10px]" fill="var(--ink-2)">{steps[i]}</text>
        </g>
      ))}
      <text x={cx} y={cy - 4} textAnchor="middle" className={label} fill="var(--accent)">Self-heating</text>
      <text x={cx} y={cy + 10} textAnchor="middle" className={label} fill="var(--muted)">feedback loop</text>
    </svg>
  );
}

function Flow() {
  const cx = 200, cy = 150, R = 38;
  const lines: string[] = [];
  for (let k = -7; k <= 7; k++) {
    if (k === 0) continue;
    let x = 0, y = cy + k * 19;
    let d = `M ${x} ${y.toFixed(1)}`;
    for (let s = 0; s < 400 && x < 400; s++) {
      const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy, R2 = R * R, r4 = r2 * r2;
      const u = 1 - (R2 * (dx * dx - dy * dy)) / r4, v = -(2 * R2 * dx * dy) / r4;
      const sp = Math.hypot(u, v) || 1;
      x += (u / sp) * 2; y += (v / sp) * 2;
      if (s % 3 === 0) d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    lines.push(d);
  }
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="Streamlines of potential flow around a circular cylinder, bending symmetrically around it">
      {lines.map((d, i) => <path key={i} d={d} {...stroke} stroke={Math.abs(i - 6.5) < 2 ? "var(--accent)" : "var(--ink-2)"} opacity={Math.abs(i - 6.5) < 2 ? 0.9 : 0.55} />)}
      <line x1="0" y1={cy} x2={cx - R} y2={cy} stroke="var(--accent)" strokeWidth="0.8" strokeDasharray="10 3 2 3" />
      <line x1={cx + R} y1={cy} x2="400" y2={cy} stroke="var(--accent)" strokeWidth="0.8" strokeDasharray="10 3 2 3" />
      <circle cx={cx} cy={cy} r={R} fill="var(--panel)" stroke="var(--ink)" />
      <text x="12" y="20" className={label} fill="var(--muted)">U∞ →</text>
      <text x={cx} y={cy - R - 8} textAnchor="middle" className={label} fill="var(--accent)">|V| = 2U∞</text>
    </svg>
  );
}

function Steering() {
  // Ackermann: wheelbase L, track T, turning centre on the rear-axle line.
  const L = 130, T = 90, x0 = 110, y0 = 90; // front axle at y0, rear at y0+L
  const Rc = 210; // distance to turning centre from car centreline
  const ox = x0 + T / 2 + Rc, oy = y0 + L; // turning centre
  const fl = [x0, y0], fr = [x0 + T, y0];
  const ang = (p: number[]) => Math.atan2(oy - p[1], ox - p[0]) * (180 / Math.PI) - 90 + 180;
  const wheel = (x: number, y: number, a: number, key: string) => (
    <g key={key} transform={`translate(${x} ${y}) rotate(${a})`}>
      <rect x="-5" y="-14" width="10" height="28" fill="var(--panel)" stroke="var(--ink-2)" />
    </g>
  );
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="Ackermann steering geometry: lines through the front wheel axes meet at a single turning centre on the extended rear axle">
      <rect x={x0} y={y0} width={T} height={L} {...thin} />
      <line x1={x0} y1={y0 + L} x2={ox} y2={oy} stroke="var(--accent)" strokeDasharray="10 3 2 3" strokeWidth="0.8" />
      <line x1={fl[0]} y1={fl[1]} x2={ox} y2={oy} stroke="var(--accent)" strokeWidth="0.8" />
      <line x1={fr[0]} y1={fr[1]} x2={ox} y2={oy} stroke="var(--accent)" strokeWidth="0.8" />
      {wheel(fl[0], fl[1], ang(fl) - 90, "fl")}
      {wheel(fr[0], fr[1], ang(fr) - 90, "fr")}
      {wheel(x0, y0 + L, 0, "rl")}
      {wheel(x0 + T, y0 + L, 0, "rr")}
      <circle cx={ox} cy={oy} r="4" fill="var(--accent)" />
      <text x={ox - 6} y={oy + 20} textAnchor="end" className={label} fill="var(--accent)">Turning centre</text>
      <text x={x0 - 10} y={y0 + L / 2} textAnchor="end" className={label} fill="var(--muted)">L</text>
      <text x={x0 + T / 2} y={y0 - 24} textAnchor="middle" className={label} fill="var(--muted)">T</text>
    </svg>
  );
}

export function ProjectFigure({ kind }: { kind: Kind }) {
  if (kind === "ballmill") return <BallMill />;
  if (kind === "runaway") return <Runaway />;
  if (kind === "flow") return <Flow />;
  return <Steering />;
}
