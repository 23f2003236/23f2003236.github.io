"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { CountUp, Reveal, useInView } from "@/components/reveal";
import { ProjectDialog } from "@/components/project-dialog";
import { additionalProjects, projects, type Project, type ProjectStory } from "@/lib/data";
import { cn } from "@/lib/utils";

function StackChips({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Tech stack">
      {items.map((s) => (
        <li
          key={s}
          className="rounded-sm border border-border px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

function CardLinks({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      {project.links.live && (
        <a
          href={project.links.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[13px] font-medium text-brand transition-colors hover:text-brand-strong"
        >
          Live deployment
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      )}
      <a
        href={project.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <Github className="h-3.5 w-3.5" aria-hidden />
        GitHub
      </a>
      <button
        onClick={onOpen}
        className="group inline-flex items-center gap-1 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        Case study
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </button>
    </div>
  );
}

const storyLabels: { key: keyof ProjectStory; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "solution", label: "Solution" },
  { key: "engineering", label: "Engineering" },
  { key: "result", label: "Result" },
];

/** PROBLEM / SOLUTION / ENGINEERING / RESULT — concise, labeled, scannable. */
function StoryBlock({
  story,
  keys = ["problem", "solution", "engineering", "result"],
  columns = 2,
  className,
}: {
  story: ProjectStory;
  keys?: (keyof ProjectStory)[];
  columns?: 1 | 2 | 4;
  className?: string;
}) {
  const items = storyLabels.filter((s) => keys.includes(s.key));
  return (
    <dl
      className={cn(
        "grid gap-x-8 gap-y-4",
        columns === 2 && "sm:grid-cols-2",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {items.map(({ key, label }) => (
        <div key={key}>
          <dt className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-brand">
            {label}
          </dt>
          <dd
            className={cn(
              "mt-1.5 text-[13px] leading-relaxed",
              key === "result" ? "text-foreground/90" : "text-muted-foreground"
            )}
          >
            {story[key]}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/* 01 — featured: Cortex Agent */
function FeaturedCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="surface surface-hover group grid overflow-hidden rounded-lg lg:grid-cols-[1.02fr_1fr]">
      <div className="flex flex-col p-6 md:p-9">
        <div className="flex items-baseline justify-between">
          <p className="kicker text-brand">{project.index}</p>
          <p className="kicker">{project.kind}</p>
        </div>
        <h3 className="display mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
          {project.name}
        </h3>
        <p className="mt-2 text-[15px] font-medium text-foreground/80">{project.tagline}</p>

        <StoryBlock story={project.story} className="mt-6" />

        <div className="mt-6 grid grid-cols-3 gap-4 border-y border-border py-4">
          {project.metrics?.map((m) => (
            <div key={m.label}>
              <p className="display text-xl font-semibold text-foreground md:text-2xl">
                {m.display}
              </p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        <StackChips items={project.stack} className="mt-5" />
        <div className="mt-auto">
          <CardLinks project={project} onOpen={onOpen} />
        </div>
      </div>
      <div className="relative min-h-[280px] overflow-hidden border-t border-border lg:border-l lg:border-t-0">
        <Image
          src={project.image!.src}
          alt={project.image!.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          placeholder="empty"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent"
        />
      </div>
    </article>
  );
}

/* 02 — split reversed: NostalgiaNet */
function SplitCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="surface surface-hover group grid overflow-hidden rounded-lg lg:grid-cols-[1fr_1.02fr]">
      <div className="relative min-h-[280px] overflow-hidden border-b border-border lg:border-b-0 lg:border-r">
        <Image
          src={project.image!.src}
          alt={project.image!.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
          placeholder="empty"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent"
        />
      </div>
      <div className="flex flex-col p-6 md:p-9">
        <div className="flex items-baseline justify-between">
          <p className="kicker text-brand">{project.index}</p>
          <p className="kicker">{project.kind}</p>
        </div>
        <h3 className="display mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
          {project.name}
        </h3>
        <p className="mt-2 text-[15px] font-medium text-foreground/80">{project.tagline}</p>
        <StoryBlock story={project.story} className="mt-6" />
        <StackChips items={project.stack} className="mt-6" />
        <div className="mt-auto">
          <CardLinks project={project} onOpen={onOpen} />
        </div>
      </div>
    </article>
  );
}

/* 03 — metrics-led: Smart MCQ Solver (the leaderboard panel IS the result) */
function MetricsCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  const max = 0.77;
  const min = 0.7; // transparent baseline so differences are visible
  return (
    <article className="surface surface-hover overflow-hidden rounded-lg">
      <div className="grid lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col p-6 md:p-9">
          <div className="flex items-baseline justify-between">
            <p className="kicker text-brand">{project.index}</p>
            <p className="kicker">{project.kind}</p>
          </div>
          <h3 className="display mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
            {project.name}
          </h3>
          <p className="mt-2 text-[15px] font-medium text-foreground/80">{project.tagline}</p>
          <StoryBlock
            story={project.story}
            keys={["problem", "solution", "engineering"]}
            columns={1}
            className="mt-6"
          />
          <StackChips items={project.stack} className="mt-6" />
          <div className="mt-auto">
            <CardLinks project={project} onOpen={onOpen} />
          </div>
        </div>

        <div
          ref={ref}
          className="border-t border-border bg-[#0b0d12] p-6 md:p-9 lg:border-l lg:border-t-0"
          aria-label="Result — leaderboard metrics, MAP@3"
        >
          <p className="kicker mb-5">
            Result — verified leaderboard · MAP@3
          </p>
          <ul className="space-y-4">
            {project.metrics?.map((m, i) => {
              const isEnsemble = i === project.metrics!.length - 1;
              const width = `${(((m.value - min) / (max - min)) * 100).toFixed(1)}%`;
              return (
                <li key={m.label}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3">
                    <span
                      className={cn(
                        "text-[12.5px]",
                        isEnsemble ? "font-semibold text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {m.label}
                    </span>
                    <span
                      className={cn(
                        "font-mono text-sm tabular-nums",
                        isEnsemble ? "font-semibold text-brand" : "text-foreground/80"
                      )}
                    >
                      {inView ? <CountUp value={m.value} decimals={4} duration={1100} /> : "0.0000"}
                    </span>
                  </div>
                  <div className={cn("meter", inView && "meter-visible")}>
                    <span
                      style={{
                        width,
                        transitionDelay: `${i * 90}ms`,
                        background: isEnsemble ? "var(--brand)" : "rgba(236,234,228,0.35)",
                      }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 font-mono text-[10px] leading-relaxed text-muted-foreground/80">
            Verified from the repository README. Bar scale runs 0.70 → 0.77 to make
            differences visible. Ensemble beats every single model.
          </p>
        </div>
      </div>
    </article>
  );
}

/* 04 — wide editorial strip: EMP (4-across story, no redundant highlight list) */
function WideCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="surface surface-hover rounded-lg p-6 md:p-9">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-5">
          <p className="kicker text-brand">{project.index}</p>
          <h3 className="display text-2xl font-semibold tracking-tight md:text-3xl">
            {project.name}
          </h3>
        </div>
        <p className="kicker">{project.kind}</p>
      </div>
      <p className="mt-2 text-[15px] font-medium text-foreground/80">{project.tagline}</p>
      <StoryBlock story={project.story} columns={4} className="mt-7" />
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
        <StackChips items={project.stack} />
        <CardLinks project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

export function Work() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [p1, p2, p3, p4] = projects;

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">01 / Selected work</p>
              <h2
                id="work-title"
                className="display mt-4 text-4xl font-semibold tracking-tight md:text-6xl"
              >
                Systems that ship.
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
              Four case studies from real repositories — every link verified, every metric
              taken from source. Open a case study for architecture and decisions.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-10 md:space-y-14">
          <Reveal>
            <FeaturedCard project={p1} onOpen={() => setSelected(p1)} />
          </Reveal>
          <Reveal>
            <SplitCard project={p2} onOpen={() => setSelected(p2)} />
          </Reveal>
          <Reveal>
            <MetricsCard project={p3} onOpen={() => setSelected(p3)} />
          </Reveal>
          <Reveal>
            <WideCard project={p4} onOpen={() => setSelected(p4)} />
          </Reveal>
        </div>

        {/* Additional projects — deliberately compact */}
        <Reveal className="mt-16 md:mt-20">
          <div className="mb-2 flex items-baseline justify-between">
            <p className="kicker">Additional projects</p>
            <p className="hidden font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground/70 md:block">
              smaller scope, same standards
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {additionalProjects.map((p) => (
              <li key={p.name}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-1 py-4 transition-colors md:grid-cols-[240px_1fr_190px] md:items-baseline md:gap-6"
                >
                  <span className="display text-[15px] font-medium text-foreground transition-colors group-hover:text-brand">
                    {p.name}
                  </span>
                  <span className="text-[13px] leading-relaxed text-muted-foreground">
                    {p.note}
                  </span>
                  <span className="hidden justify-end font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground/70 md:flex">
                    {p.tag}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
