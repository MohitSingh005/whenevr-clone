import Link from "next/link";
import { BLOG_POSTS, FEATURES, SERVICE_TAGS, TESTIMONIALS } from "@/lib/constants";
import { FaqAccordion } from "@/components/faq-accordion";
import { SiteHeader } from "@/components/site-header";
import { TagMarquee } from "@/components/tag-marquee";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
      {children}
    </p>
  );
}

function LogoStrip() {
  const names = ["RelayOne", "Minos", "Haptik", "Octave", "Nimbus", "Stripe"];
  return (
    <div className="mt-14 border-t border-border pt-10 sm:mt-16 sm:pt-12">
      <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted">
        Trusted by the biggest brands worldwide
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-60 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0">
        {names.map((name) => (
          <span
            key={name}
            className="text-sm font-semibold tracking-tight text-text/80 sm:text-base"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Landing() {
  return (
    <>
      <SiteHeader />
      <TagMarquee />

      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[100px]" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-[320px] w-[320px] rounded-full bg-white/[0.04] blur-[90px]" />
          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 md:pb-24 md:pt-20 lg:px-8">
            <div className="mx-auto max-w-3xl text-center animate-fade-up">
              <h1 className="text-balance text-[2.125rem] font-semibold leading-[1.1] tracking-tight text-text sm:text-5xl md:text-[3.25rem] lg:text-[3.5rem]">
                World-class design whenevr you need it.
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
                A monthly design subscription for startups, creators, and teams who need work done
                without the wait.
              </p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="#pricing"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:scale-[1.02] hover:brightness-105 active:scale-[0.98]"
                >
                  See Pricing
                </Link>
                <Link
                  href="#book-a-call"
                  id="book-a-call"
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-elevated/60 px-5 text-sm font-medium text-text backdrop-blur-sm transition-all duration-200 hover:border-white/15 hover:bg-white/[0.06]"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Book a 15-min intro call
                  <span className="text-muted transition-colors group-hover:text-text">→</span>
                </Link>
              </div>
              <p className="mt-2 text-center text-xs text-muted sm:text-left sm:pl-[calc(50%-10rem)]">
                <span className="hidden sm:inline">Available now · </span>
                View calendar
              </p>
            </div>
            <LogoStrip />
          </div>
        </section>

        <section id="how-it-works" className="border-b border-border bg-surface/30 py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionLabel>How it works</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-text sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
              Welcome to the better way of getting design done.
            </h2>
          </div>
        </section>

        <section id="pricing" className="border-b border-border py-16 sm:py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-elevated to-surface p-6 sm:p-8 lg:col-span-5">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
              <div>
                <p className="text-sm font-medium text-muted">whenevr</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-semibold tracking-tight sm:text-6xl">$2,995</span>
                  <span className="text-lg text-muted">/month</span>
                </div>
                <Link
                  href="#pricing-full"
                  className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:scale-[1.01] hover:brightness-105 active:scale-[0.99] sm:w-auto sm:min-w-[200px] sm:px-8"
                >
                  Join today
                </Link>
              </div>
              <div className="mt-10 rounded-2xl border border-border bg-page/50 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted">
                    Step 1
                  </span>
                  <span className="inline-flex items-center rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Popular
                  </span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight">Subscribe</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Pick a plan and get started right away. No calls, no setup, just design on demand.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {SERVICE_TAGS.slice(0, 6).map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border bg-white/[0.03] px-2.5 py-1 text-xs text-text/85"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-2 lg:gap-8">
              <article className="rounded-3xl border border-border bg-surface/40 p-6 transition-colors duration-200 hover:border-white/12 hover:bg-surface/60 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Step 2
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">Request</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  Submit any design task you need. Landing pages, product visuals, brand assets, and
                  more.
                </p>
              </article>
              <article className="rounded-3xl border border-border bg-surface/40 p-6 transition-colors duration-200 hover:border-white/12 hover:bg-surface/60 sm:p-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Step 3
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">Receive</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  Your design is delivered in a few business days. Simple, fast, and ready to use.
                </p>
              </article>
              <article className="rounded-3xl border border-dashed border-border bg-transparent p-6 sm:col-span-2 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    100+ clients getting better design, faster.
                  </h3>
                  <p className="mt-2 text-sm text-muted">Example content for demo purposes only.</p>
                </div>
                <Link
                  href="#book-a-call"
                  className="mt-6 inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-border bg-elevated px-5 text-sm font-medium text-text transition-all duration-200 hover:border-white/15 hover:bg-white/[0.05] sm:mt-0"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Book a 15-min intro call
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="border-b border-border py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionLabel>Features</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Everything you need and nothing you don&apos;t.
            </h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-border bg-surface/30 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/12 hover:bg-surface/50 sm:p-6"
                >
                  <div className="mb-3 h-1 w-8 rounded-full bg-accent/80 transition-all duration-200 group-hover:w-12" />
                  <h3 className="text-base font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <TagMarquee />

        <section className="border-b border-border py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Turns out, people like getting things done.
            </h2>
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.name}
                  className="flex flex-col rounded-2xl border border-border bg-elevated/40 p-6 transition-all duration-200 hover:border-white/12"
                >
                  <blockquote className="flex-1 text-sm leading-relaxed text-text/90 sm:text-[15px]">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-border pt-4">
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-8 text-center text-xs text-muted">
              Example content for demo purposes only.
            </p>
          </div>
        </section>

        <section id="pricing-full" className="border-b border-border bg-surface/25 py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
              <div>
                <p className="text-sm font-medium text-muted">whenevr</p>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
                  Submit any design task you need. Landing pages, product visuals, brand assets, and
                  more.
                </p>
                <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-page/60 px-4 py-2 text-sm">
                  <span className="text-muted">Additional Active Task</span>
                  <span className="font-semibold text-accent">+$995</span>
                </div>
              </div>
              <div className="rounded-3xl border border-border bg-gradient-to-b from-elevated to-page p-6 sm:p-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-semibold tracking-tight">$2,995</span>
                  <span className="text-muted">/month</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-muted">
                  {[
                    "Unlimited design requests",
                    "One active task at a time",
                    "Delivered in a few business days",
                    "Source files included",
                    "Cancel or pause anytime",
                  ].map((line) => (
                    <li key={line} className="flex gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span className="leading-relaxed text-text/90">{line}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://stripe.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground transition-transform duration-200 hover:scale-[1.01] hover:brightness-105 active:scale-[0.99]"
                >
                  Join today
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="blog" className="py-16 sm:py-20 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionLabel>Blog</SectionLabel>
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Practical reads to help you move faster.
            </h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {BLOG_POSTS.map((post) => (
                <Link
                  key={post.title}
                  href={post.href}
                  className="group flex flex-col rounded-2xl border border-border bg-surface/30 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/12 hover:bg-surface/50 sm:p-6"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {post.category}
                  </span>
                  <span className="mt-3 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-text">
                    {post.title}
                  </span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</span>
                  <span className="mt-4 text-xs font-medium text-muted transition-colors group-hover:text-text">
                    {post.meta}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-surface/20 py-16 sm:py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-4">
              <SectionLabel>FAQs</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <div className="mt-10 rounded-2xl border border-border bg-page/50 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">Email</p>
                <a
                  href="mailto:hello@whenevr.com"
                  className="mt-2 block text-lg font-medium text-text underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  hello@whenevr.com
                </a>
                <a
                  href="mailto:hello@whenevr.com"
                  className="mt-4 inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-sm font-medium transition-colors hover:border-white/20 hover:bg-white/[0.04]"
                >
                  Get in touch
                </a>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:text-left sm:px-6 lg:px-8">
          <p className="max-w-md text-xs leading-relaxed text-muted">
            <a
              href="https://www.framer.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 transition-colors hover:text-text hover:underline"
            >
              Create a free website with Framer
            </a>
            , the website builder loved by startups, designers and agencies.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted">
            <Link href="/privacy-policy" className="transition-colors hover:text-text">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-text">
              Terms of Service
            </Link>
            <span className="text-text/40">·</span>
            <span>whenevr®</span>
          </div>
        </div>
      </footer>
    </>
  );
}
