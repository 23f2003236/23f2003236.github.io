"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const stages = [
  {
    n: "01",
    title: "Idea",
    body: "Interrogate the actual constraint before touching code. What breaks today, for whom, and what would 'solved' measurably mean?",
  },
  {
    n: "02",
    title: "System design",
    body: "Design the data model and boundaries first — schemas, state machines, contracts. Most late bugs are early decisions.",
  },
  {
    n: "03",
    title: "Implementation",
    body: "Build the thinnest honest version end to end: real auth, real persistence, real errors. No mock stages that never ship.",
  },
  {
    n: "04",
    title: "Evaluation",
    body: "Tests for the edges that matter — concurrency, authz boundaries, leakage audits. Leaderboards over flattering local metrics.",
  },
  {
    n: "05",
    title: "Deployment",
    body: "Ship it publicly, wire the cron, smoke-test the route. A system isn't finished until it's reachable.",
  },
];

export function Approach() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(raf);
    }
    let raf = 0;
    const update = () => {
      const el = railRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      // both rails "draw" as the section scrolls through the viewport:
      // 0 when the rail enters at the bottom, 1 once it sits ~38% from the top
      const p = desktop
        ? (vh * 0.88 - r.top) / (vh * 0.5)
        : (vh * 0.62 - r.top) / r.height;
      setProgress(Math.min(Math.max(p, 0), 1));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeIdx = Math.min(stages.length - 1, Math.floor(progress * stages.length));

  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="scroll-mt-20 border-t border-border bg-[#0b0d11]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">04 / Engineering approach</p>
              <h2
                id="approach-title"
                className="display mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
              >
                Idea to deployment, on purpose.
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                I like building end-to-end systems rather than isolated notebooks — the
                same loop, every time, from framing to a live URL.
              </p>
              <p
                className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-brand/80"
                aria-hidden
              >
                phase {String(activeIdx + 1).padStart(2, "0")} / 05 —{" "}
                {stages[activeIdx].title.toLowerCase()}
              </p>
            </div>
          </div>
        </Reveal>

        <div ref={railRef} className="relative mt-16">
          {/* mobile rail — vertical */}
          <div
            aria-hidden
            className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-border lg:hidden"
          >
            <div
              className="h-full w-px origin-top bg-brand/70"
              style={{ transform: `scaleY(${progress})` }}
            />
          </div>
          {/* desktop rail — horizontal */}
          <div
            aria-hidden
            className="absolute left-0 top-[7px] hidden h-px w-full bg-border lg:block"
          >
            <div
              className="h-px w-full origin-left bg-brand/70"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>

          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {stages.map((s, i) => {
              const active = progress >= i / stages.length;
              return (
                <li
                  key={s.n}
                  className="relative pl-8 lg:pl-0 lg:pt-9"
                  data-active={active}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border bg-background transition-colors duration-500 lg:left-0 lg:top-0",
                      active ? "border-brand bg-brand/25" : "border-border bg-background"
                    )}
                  />
                  <p
                    className={cn(
                      "font-mono text-[10.5px] tracking-[0.2em] transition-colors duration-500",
                      active ? "text-brand" : "text-muted-foreground/60"
                    )}
                  >
                    {s.n}
                  </p>
                  <h3
                    className={cn(
                      "display mt-2 text-lg font-semibold tracking-tight transition-colors duration-500",
                      active ? "text-foreground" : "text-foreground/55"
                    )}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-2.5 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal delay={200}>
          <blockquote className="mt-16 border-l-2 border-brand pl-5 md:pl-6">
            <p className="max-w-2xl text-lg font-medium leading-relaxed text-foreground/90 md:text-xl">
              &ldquo;This person doesn&apos;t just learn technologies — they actually build
              systems.&rdquo;
            </p>
            <footer className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
              The bar I build against
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
