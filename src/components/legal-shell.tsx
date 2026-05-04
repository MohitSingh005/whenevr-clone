import Link from "next/link";

export function LegalShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tight text-text transition-opacity hover:opacity-80"
        >
          whenevr<sup className="ml-0.5 text-[10px] font-normal opacity-70">®</sup>
        </Link>
      </header>
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">{title}</h1>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted sm:text-[15px]">
          {children}
        </div>
        <p className="mt-12 text-xs text-muted">
          Demo placeholder copy for portfolio / application purposes only.
        </p>
      </main>
    </div>
  );
}
