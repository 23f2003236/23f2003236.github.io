import { ArrowUpRight, Github, Trophy } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { githubRepos, site } from "@/lib/data";

export function OpenSource() {
  return (
    <section
      id="opensource"
      aria-labelledby="gh-title"
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <p className="kicker">05 / Code &amp; experiments</p>
          <h2
            id="gh-title"
            className="display mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
          >
            Public by default.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* GitHub */}
          <Reveal>
            <div className="surface flex h-full flex-col rounded-lg">
              <div className="flex items-center justify-between border-b border-border p-6 md:px-8">
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-foreground" aria-hidden />
                  <h3 className="display text-[15px] font-semibold">Selected repositories</h3>
                </div>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-brand"
                >
                  github.com/23f2003236
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </div>
              <ul className="divide-y divide-border">
                {githubRepos.map((r) => (
                  <li key={r.name}>
                    <a
                      href={r.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-6 px-6 py-3.5 transition-colors hover:bg-[#11141b] md:px-8"
                    >
                      <span className="shrink-0 font-mono text-[12.5px] text-foreground/90 transition-colors group-hover:text-brand">
                        {r.name}
                      </span>
                      <span className="text-right text-[12px] leading-relaxed text-muted-foreground">
                        {r.desc}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-auto px-6 py-4 font-mono text-[10.5px] text-muted-foreground/70 md:px-8">
                Full history — including coursework, notes and experiments — on the
                profile.
              </p>
            </div>
          </Reveal>

          {/* Kaggle */}
          <Reveal delay={100}>
            <div className="surface flex h-full flex-col rounded-lg">
              <div className="flex items-center justify-between border-b border-border p-6 md:px-8">
                <div className="flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-brand" aria-hidden />
                  <h3 className="display text-[15px] font-semibold">Kaggle</h3>
                </div>
                <a
                  href={site.links.kaggle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-brand"
                >
                  lukerohan
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </div>
              <div className="flex flex-1 flex-col gap-5 p-6 md:px-8">
                <div>
                  <p className="text-[13.5px] font-semibold text-foreground">
                    Smart MCQ Solver Challenge
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    The IIT Madras Deep Learning course ran as a Kaggle-style competition:
                    5-option MCQs, scored by MAP@3. The final weighted ensemble of four
                    models scored{" "}
                    <span className="font-mono text-brand">0.7602 MAP@3</span> on the
                    competition leaderboard — above every individual model — with the
                    submission notebook published in the repository.
                  </p>
                </div>
                <div className="mt-auto rounded-md border border-border bg-[#0b0d12] p-4">
                  <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
                    <span className="text-brand">$</span> honest-ml note — local validation
                    was invalidated by data leakage (242 dup rows, 267 train/test
                    overlaps). Leaderboard was the only trusted signal.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
