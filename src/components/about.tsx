import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/data";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <Reveal>
              <p className="kicker">02 / About</p>
              <h2
                id="about-title"
                className="display mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
              >
                I don&apos;t stop at notebooks.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-8 max-w-2xl space-y-5 text-[15px] leading-relaxed text-foreground/80 md:text-base">
                <p>
                  I&apos;m a third-year B.S. Data Science &amp; Applications student at IIT
                  Madras, and I spend most of my time doing the same thing: taking an idea
                  from a rough problem statement to a system that actually runs — designed,
                  implemented, evaluated, and deployed. Each project has real architecture, tests, and a live URL where possible.
                </p>
                <p>
                  My work sits where machine learning meets software engineering. On the ML
                  side that means building models the honest way — baselines first, leakage
                  audits, leaderboard-anchored evaluation — like my Smart MCQ Solver, where
                  a four-model ensemble beat every individual model. On the engineering side
                  it means agents with real tool loops, concurrency-safe booking systems,
                  JWT stateless APIs, and background job pipelines.
                </p>
                <p>
                  I&apos;m drawn to AI/ML engineering and full-stack development for the same
                  reason: both reward fundamentals over hype. I like free-tier deployments,
                  boring databases, and code someone else can actually read. Currently
                  deepening applied ML — and taking every project from notebook to a system
                  that actually runs.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <aside className="surface rounded-lg p-6 md:p-7" aria-label="Profile facts">
              <div className="flex items-center gap-3 border-b border-border pb-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-md border border-line-strong bg-secondary">
                  <GraduationCap className="h-4 w-4 text-brand" aria-hidden />
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold text-foreground">
                    {site.education.school}
                  </p>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                    {site.education.degree} · {site.education.status}
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-5">
                <div>
                  <dt className="kicker">Focus</dt>
                  <dd className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/85">
                    AI/ML engineering · Full-stack development · Generative AI · Backend
                    systems
                  </dd>
                </div>
                <div>
                  <dt className="kicker">Currently</dt>
                  <dd className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/85">
                    Deepening applied ML while shipping Cortex Agent under active
                    development — and taking course projects from notebook to deployment.
                  </dd>
                </div>
                <div>
                  <dt className="kicker">How I work</dt>
                  <dd className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/85">
                    Data-model first. Constraints over conventions. Free-tier deployments.
                    Tests for the edges that matter.
                  </dd>
                </div>
                <div>
                  <dt className="kicker">Elsewhere</dt>
                  <dd className="mt-2 flex flex-col gap-1.5">
                    {[
                      { label: "github.com/23f2003236", href: site.links.github },
                      { label: "LinkedIn — rohan-k", href: site.links.linkedin },
                      { label: "kaggle.com/lukerohan", href: site.links.kaggle },
                    ].map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:text-brand"
                      >
                        {l.label}
                        <ArrowUpRight
                          className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden
                        />
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
