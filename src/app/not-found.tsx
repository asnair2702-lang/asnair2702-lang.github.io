import type { Metadata } from "next";
import Link from "next/link";
import { FlowField } from "@/components/FlowField";

export const metadata: Metadata = { title: "Not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-dvh place-items-center overflow-hidden">
      <FlowField className="absolute inset-0 opacity-60" showReadout={false} />
      <div className="relative mx-5 max-w-lg border border-line-strong bg-bg/90 p-8 backdrop-blur md:p-12">
        <p className="annot text-accent">Error 404 · Sheet not found</p>
        <h1 className="display mt-4 text-6xl text-ink md:text-7xl">Flow separated.</h1>
        <p className="mt-5 leading-relaxed text-ink-2">
          This page isn&rsquo;t in the drawing set. It may have been renamed, or the link was mistyped.
        </p>
        <Link href="/" className="mt-8 inline-flex bg-accent px-5 py-3 text-sm font-medium text-accent-ink">
          Back to the first sheet
        </Link>
      </div>
    </main>
  );
}
