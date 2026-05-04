import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">404</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-sm text-center text-sm text-muted">
        The page you&apos;re looking for doesn&apos;t exist or was moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:scale-[1.02] hover:brightness-105 active:scale-[0.98]"
      >
        Go home
      </Link>
    </div>
  );
}
