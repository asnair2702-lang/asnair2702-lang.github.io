import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const dynamic = "force-static";
export const alt = `${profile.name}: ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Streamlines of potential flow past a cylinder, computed at build time.
function streamlines(cx: number, cy: number, R: number, W: number, H: number) {
  const out: string[] = [];
  for (let k = -9; k <= 9; k++) {
    if (k === 0) continue;
    let x = 0, y = cy + k * 30;
    let d = `M ${x} ${y.toFixed(1)}`;
    for (let s = 0; s < 900 && x < W; s++) {
      const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy, R2 = R * R, r4 = r2 * r2;
      const u = 1 - (R2 * (dx * dx - dy * dy)) / r4, v = -(2 * R2 * dx * dy) / r4;
      const sp = Math.hypot(u, v) || 1;
      x += (u / sp) * 3; y += (v / sp) * 3;
      if (y < -20 || y > H + 20) break;
      if (s % 4 === 0) d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    out.push(d);
  }
  return out;
}

export default function OgImage() {
  const cx = 900, cy = 315, R = 70;
  const lines = streamlines(cx, cy, R, 1200, 630);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0b0d", position: "relative", fontFamily: "sans-serif" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          {lines.map((d, i) => (
            <path key={i} d={d} fill="none" stroke={Math.abs(i - 8.5) < 2 ? "#f0a23b" : "#bdb8ad"} strokeOpacity={Math.abs(i - 8.5) < 2 ? 0.95 : 0.35} strokeWidth={1.5} />
          ))}
          <circle cx={cx} cy={cy} r={R} fill="#0a0b0d" stroke="#ede8de" strokeWidth={2} />
          <line x1={cx - R - 24} y1={cy} x2={cx + R + 24} y2={cy} stroke="#f0a23b" strokeWidth={1.5} strokeDasharray="14 4 3 4" />
          <line x1={cx} y1={cy - R - 24} x2={cx} y2={cy + R + 24} stroke="#f0a23b" strokeWidth={1.5} strokeDasharray="14 4 3 4" />
        </svg>
        <div style={{ position: "absolute", top: 0, left: 0, width: 760, height: 630, background: "linear-gradient(90deg, #0a0b0d 55%, rgba(10,11,13,0))", display: "flex" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex", color: "#8f8b82", fontSize: 20, letterSpacing: 4 }}>DWG. ASN-001 · MECHANICAL ENGINEER</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", color: "#ede8de", fontSize: 104, lineHeight: 1, letterSpacing: -3 }}>{profile.name}</div>
            <div style={{ display: "flex", color: "#f0a23b", fontSize: 38, marginTop: 24 }}>{profile.headline}</div>
          </div>
          <div style={{ display: "flex", color: "#bdb8ad", fontSize: 22 }}>B.Tech TKMCE · CGPA 9.26 · GATE XE 2024 AIR 531 · BEL</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
