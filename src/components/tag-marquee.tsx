import { SERVICE_TAGS } from "@/lib/constants";

function TagPill({ label }: { label: string }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-border bg-elevated px-4 py-2 text-sm font-medium tracking-tight text-text/90 transition-colors duration-200 hover:border-white/15 hover:bg-white/[0.04]">
      {label}
    </span>
  );
}

export function TagMarquee() {
  const row = [...SERVICE_TAGS, ...SERVICE_TAGS];
  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/50 py-3">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-page to-transparent md:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-page to-transparent md:w-24" />
      <div className="flex w-max gap-3 animate-marquee px-3">
        {row.map((tag, i) => (
          <TagPill key={`${tag}-${i}`} label={tag} />
        ))}
      </div>
    </div>
  );
}
