"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { sections } from "@/content/site";
import { profile } from "@/content/profile";
import { Encoder, grayString } from "./Encoder";

function useActiveSection() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const mid = window.innerHeight * 0.35;
      let idx = 0;
      els.forEach((el, i) => { if (el.getBoundingClientRect().top <= mid) idx = i; });
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return active;
}

const subscribeTheme = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};
const getTheme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "dark" as const);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid h-9 w-9 place-items-center border border-line text-ink-2 transition-colors hover:border-accent hover:text-accent"
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      title={theme === "dark" ? "Tracing paper" : "Night drafting"}
    >
      {theme === "dark" ? <Sun size={15} strokeWidth={1.5} /> : <Moon size={15} strokeWidth={1.5} />}
    </button>
  );
}

export function Header() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const navItems = sections.slice(1);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-5 md:px-10">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <span className="display text-[1.65rem] leading-none text-ink">A<span className="text-accent">.</span>S<span className="text-accent">.</span>N</span>
        </a>

        <nav aria-label="Sections" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((s, i) => {
              const isActive = active === i + 1;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`px-2.5 py-2 text-[13px] transition-colors ${isActive ? "text-ink" : "text-muted hover:text-ink"}`}
                  >
                    <span className="mr-1 font-mono text-[10px] text-accent/80">{String(i + 1).padStart(2, "0")}</span>
                    {s.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-2">
          <div className="hidden items-center gap-2 sm:flex" title="Absolute Gray-code encoder: one bit changes per section">
            <Encoder index={active} className="h-9 w-9" />
            <span className="font-mono text-[10px] leading-tight text-muted">
              <span className="block tracking-[0.2em] text-ink-2">{grayString(active)}</span>
              <span className="block uppercase tracking-widest">{sections[active]?.label}</span>
            </span>
            <span className="sr-only" aria-live="polite">Current section: {sections[active]?.label}</span>
          </div>
          <ThemeToggle />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center border border-line text-ink-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={16} strokeWidth={1.5} /> : <Menu size={16} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Sections" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg px-5 pb-10 pt-6 lg:hidden">
          <ul>
            {navItems.map((s, i) => (
              <li key={s.id} className="border-b border-line">
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-4xl text-ink">{s.label}</span>
                  <span className="ml-auto font-mono text-[10px] tracking-[0.2em] text-muted">{grayString(i + 1)}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
