"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowDownToLine } from "lucide-react";
import { FlowField } from "./FlowField";
import { profile } from "@/content/profile";
import { resumeFile } from "@/content/social-links";
import { revision } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section id="top" aria-labelledby="hero-name" className="relative min-h-[100svh] overflow-hidden">
      <FlowField className="absolute inset-0" />

      {/* legibility scrim on the text side only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,var(--bg)_0%,color-mix(in_srgb,var(--bg)_82%,transparent)_38%,transparent_70%)] max-md:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--bg)_88%,transparent)_0%,color-mix(in_srgb,var(--bg)_70%,transparent)_62%,transparent_100%)]" />

      <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-5 pb-8 pt-24 md:px-10 md:pb-8 md:pt-24">
        {/* drawing header strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          <span className="annot">Dwg. ASN-001 · Rev {revision.rev}</span>
          <span className="annot hidden sm:inline">{profile.role} · {profile.location}</span>
          {profile.availability && (
            <span className="annot flex items-center gap-2 text-ink-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {profile.availability}
            </span>
          )}
        </motion.div>

        <motion.div
          aria-hidden="true"
          className="mt-5 h-px origin-left bg-line-strong"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease }}
        />

        <div className="mt-auto pt-10">
          <h1 id="hero-name" className="display text-[clamp(4rem,min(12vw,15vh),11rem)] text-ink">
            <Line delay={0.35}>{first}</Line>
            <Line delay={0.5}>
              <span className="italic text-ink-2">{rest.join(" ")}</span>
              <span className="text-accent">.</span>
            </Line>
          </h1>

          <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-12">
            <motion.div
              className="md:col-span-6 lg:col-span-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease }}
            >
              <p className="display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.1] text-ink">{profile.headline}</p>
              <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-ink-2 md:text-[1.02rem]">{profile.intro}</p>
              <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
                <a
                  href="#about"
                  data-cursor="go"
                  className="group inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
                >
                  Read the drawing set
                  <ArrowDown size={15} strokeWidth={1.75} className="transition-transform group-hover:translate-y-0.5" />
                </a>
                <a
                  href={resumeFile}
                  download
                  data-cursor="pdf"
                  className="inline-flex items-center gap-2 border border-line-strong bg-bg/60 px-5 py-3 text-sm text-ink backdrop-blur transition-colors hover:border-accent"
                >
                  <ArrowDownToLine size={15} strokeWidth={1.5} />
                  Resume (PDF)
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-8 flex items-end justify-between gap-6"
        >
          <p className="annot max-w-[22rem] normal-case tracking-normal">
            <span className="uppercase tracking-[0.12em] text-ink-2">Fig. 1</span>{" "}
            Potential flow past a cylinder, solved live.{" "}
            <span className="hidden md:inline">Move your cursor: you are the cylinder.</span>
            <span className="md:hidden">Touch to move the cylinder.</span>
          </p>
          <a href="#about" className="pointer-events-auto flex flex-col items-center gap-2" aria-label="Scroll to About">
            <span className="annot">Scroll</span>
            <span className="relative block h-12 w-px overflow-hidden bg-line-strong">
              <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-accent" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
