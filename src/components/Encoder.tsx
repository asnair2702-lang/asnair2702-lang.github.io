/**
 * A 4-bit absolute Gray-code encoder disc. The section you are reading
 * is the sector under the read head; adjacent sections differ by one bit,
 * exactly as on a real encoder.
 */

export const gray = (n: number) => n ^ (n >> 1);
export const grayString = (n: number, bits = 4) => gray(n).toString(2).padStart(bits, "0");

const SECTORS = 16;
const BITS = 4;

function arcPath(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
  const p = (r: number, a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x0, y0] = p(r1, a0), [x1, y1] = p(r1, a1), [x2, y2] = p(r0, a1), [x3, y3] = p(r0, a0);
  return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r1},${r1} 0 0 1 ${x1.toFixed(2)},${y1.toFixed(2)} L${x2.toFixed(2)},${y2.toFixed(2)} A${r0},${r0} 0 0 0 ${x3.toFixed(2)},${y3.toFixed(2)} Z`;
}

// Pre-compute the disc geometry once.
const SIZE = 40, C = SIZE / 2, INNER = 5, RING = 3.4;
const sectorsPaths: { d: string }[] = [];
for (let k = 0; k < SECTORS; k++) {
  const g = gray(k);
  const a0 = ((k - 0.5) / SECTORS) * Math.PI * 2;
  const a1 = ((k + 0.5) / SECTORS) * Math.PI * 2;
  for (let b = 0; b < BITS; b++) {
    // ring 0 (inner) = MSB
    const bit = (g >> (BITS - 1 - b)) & 1;
    if (bit) sectorsPaths.push({ d: arcPath(C, C, INNER + b * RING, INNER + (b + 1) * RING - 0.6, a0, a1) });
  }
}

export function Encoder({ index, className = "" }: { index: number; className?: string }) {
  const angle = -(index / SECTORS) * 360;
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={className} aria-hidden="true">
      <circle cx={C} cy={C} r={INNER + BITS * RING + 0.8} fill="none" stroke="var(--line-strong)" strokeWidth="0.6" />
      <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "50% 50%", transition: "transform 700ms cubic-bezier(.65,0,.35,1)" }}>
        {sectorsPaths.map((s, i) => (
          <path key={i} d={s.d} fill="var(--ink-2)" />
        ))}
      </g>
      <circle cx={C} cy={C} r={INNER - 1.6} fill="none" stroke="var(--line-strong)" strokeWidth="0.6" />
      {/* read head */}
      <line x1={C} y1={0.6} x2={C} y2={INNER + 0.5} stroke="var(--accent)" strokeWidth="1.1" />
    </svg>
  );
}
