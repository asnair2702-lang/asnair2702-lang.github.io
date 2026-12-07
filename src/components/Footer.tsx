import { profile } from "@/content/profile";
import { revision } from "@/content/site";

/** The page ends the way a drawing does: with a title block. */
export function Footer() {
  const cell = "border-line px-4 py-3";
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-10">
        <div className="grid grid-cols-2 border border-line-strong text-[11px] md:grid-cols-6">
          <div className={`${cell} col-span-2 border-b md:border-b-0 md:border-r`}>
            <p className="annot">Title</p>
            <p className="mt-1 text-sm text-ink">{profile.name}: {profile.role}</p>
          </div>
          <div className={`${cell} border-b border-r md:border-b-0`}>
            <p className="annot">Drawn</p>
            <p className="mt-1 font-mono text-ink-2">{profile.initials}</p>
          </div>
          <div className={`${cell} border-b md:border-b-0 md:border-r`}>
            <p className="annot">Rev · Date</p>
            <p className="mt-1 font-mono text-ink-2">{revision.rev} · {revision.date}</p>
          </div>
          <div className={`${cell} border-r`}>
            <p className="annot">Scale</p>
            <p className="mt-1 font-mono text-ink-2">1:1</p>
          </div>
          <div className={`${cell} flex items-center gap-3`}>
            {/* first-angle projection symbol */}
            <svg viewBox="0 0 48 24" className="h-5 w-10 shrink-0" aria-label="First-angle projection symbol" role="img">
              <path d="M2 7 L18 3 L18 21 L2 17 Z" fill="none" stroke="var(--ink-2)" />
              <circle cx="36" cy="12" r="9" fill="none" stroke="var(--ink-2)" />
              <circle cx="36" cy="12" r="4.5" fill="none" stroke="var(--ink-2)" />
            </svg>
            <span className="annot">First angle</span>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-muted">© {new Date().getFullYear()} {profile.name}. Built with Next.js; every claim on this page is backed by a document.</p>
          <p className="text-xs text-muted">
            For engineers: press <kbd className="border border-line-strong px-1.5 py-0.5 font-mono text-[10px] text-ink-2">D</kbd>
          </p>
        </div>
      </div>
    </footer>
  );
}
