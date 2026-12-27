"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/lib/data";

export function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!project} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-h-[88vh] sm:max-w-3xl overflow-y-auto border-line-strong bg-popover p-0 sm:rounded-lg">
        {project && (
          <div className="text-left">
            <div className="border-b border-border p-6 md:p-8">
              <DialogHeader className="space-y-3 text-left">
                <p className="kicker">
                  {project.index} / {project.kind}
                </p>
                <DialogTitle className="display text-2xl font-semibold tracking-tight md:text-3xl">
                  {project.name}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                  {project.tagline}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-4 py-2 text-[13px] font-semibold text-background transition-opacity hover:opacity-85"
                  >
                    Live deployment
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                )}
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-line-strong px-4 py-2 text-[13px] font-medium transition-colors hover:bg-secondary"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden />
                  Source on GitHub
                </a>
              </div>
            </div>

            <div className="space-y-8 p-6 md:p-8">
              {/* Overview */}
              <section aria-labelledby="dlg-overview">
                <h3 id="dlg-overview" className="kicker mb-3">
                  Overview
                </h3>
                <div className="space-y-3 text-[14.5px] leading-relaxed text-foreground/85">
                  {project.detail.overview.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>

              {project.metrics && (
                <table className="w-full text-left text-sm">
                  <caption className="kicker text-left mb-3">{project.id === "smart-mcq-solver" ? "Leaderboard MAP@3" : "Model limits and tools"}</caption>
                  <tbody>{project.metrics.map(({ label, display }) => (
                    <tr key={label} className="border-t border-border">
                      <th className="py-2 font-normal">{label}</th>
                      <td className="text-right font-mono text-brand">{display}</td>
                    </tr>
                  ))}</tbody>
                </table>
              )}
              {/* Problem */}
              <section aria-labelledby="dlg-problem">
                <h3 id="dlg-problem" className="kicker mb-3">
                  Problem
                </h3>
                <p className="border-l-2 border-brand pl-4 text-[14.5px] leading-relaxed text-foreground/85">
                  {project.detail.problem}
                </p>
              </section>

              {/* Architecture */}
              <section aria-labelledby="dlg-arch">
                <h3 id="dlg-arch" className="kicker mb-3">
                  Architecture
                </h3>
                <ol className="space-y-2.5">
                  {project.detail.architecture.map((item, i) => (
                    <li key={i} className="flex gap-3 text-[13.5px] leading-relaxed text-foreground/85">
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] text-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Decisions */}
              <section aria-labelledby="dlg-decisions">
                <h3 id="dlg-decisions" className="kicker mb-3">
                  Engineering decisions
                </h3>
                <div className="space-y-4">
                  {project.detail.decisions.map((d, i) => (
                    <div key={i} className="surface rounded-md p-4">
                      <p className="text-[13.5px] font-semibold text-foreground">{d.title}</p>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                        {d.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Challenges + Results */}
              <div className="grid gap-8 md:grid-cols-2">
                <section aria-labelledby="dlg-challenges">
                  <h3 id="dlg-challenges" className="kicker mb-3">
                    Challenges
                  </h3>
                  <ul className="space-y-2.5">
                    {project.detail.challenges.map((c, i) => (
                      <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-foreground/85">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </section>
                <section aria-labelledby="dlg-results">
                  <h3 id="dlg-results" className="kicker mb-3 text-brand">
                    Results
                  </h3>
                  <ul className="space-y-2.5">
                    {project.detail.results.map((r, i) => (
                      <li key={i} className="flex gap-2.5 text-[13px] leading-relaxed text-foreground/85">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Stack */}
              <section aria-label="Technology stack">
                <h3 className="kicker mb-3">Tech stack</h3>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
