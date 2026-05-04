import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank you — Whenevr®",
  description: "Thanks for reaching out.",
};

export default function ThankYouPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-16">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Whenevr</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          You&apos;re all set.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Thanks for your interest. This is a demo confirmation page matching the Framer template
          structure.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:scale-[1.02] hover:brightness-105 active:scale-[0.98]"
          >
            Back to home
          </Link>
          <Link
            href="mailto:hello@whenevr.com"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-medium text-text transition-colors hover:border-white/20 hover:bg-white/[0.04]"
          >
            Email us
          </Link>
        </div>
      </div>
    </div>
  );
}
