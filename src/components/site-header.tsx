import Link from "next/link";

const nav = [
  { href: "#pricing", label: "Pricing" },
  { href: "#blog", label: "Blog" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-page/80 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:h-[4.5rem] sm:gap-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 text-[15px] font-semibold tracking-tight text-text transition-opacity hover:opacity-80 sm:text-base"
        >
          whenevr<sup className="ml-0.5 text-[10px] font-normal opacity-70">®</sup>
        </Link>
        <nav
          className="hidden flex-1 justify-center gap-8 md:flex"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors duration-200 hover:text-text"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <nav className="flex items-center gap-4 md:hidden" aria-label="Primary mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted transition-colors hover:text-text"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="#pricing"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-[0_0_0_1px_rgb(255_255_255/0.06)_inset] transition-transform duration-200 hover:scale-[1.02] hover:brightness-105 active:scale-[0.98] sm:px-5"
          >
            See Pricing
          </Link>
        </div>
      </div>
    </header>
  );
}
