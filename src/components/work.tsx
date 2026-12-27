"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import { additionalProjects, archive, featured, resources, site, type Project } from "@/lib/data";
import { ProjectDialog } from "./project-dialog";
import { Reveal } from "./reveal";

const groups = {
  "AI / ML": [archive.agent],
  "Full-stack": [archive.examPortal, ...additionalProjects.slice(0, 3)],
  "Learning": [...resources, ...additionalProjects.slice(3)],
};

export function Work() {
  const [selected, select] = useState<Project | null>(null);
  const [filter, setFilter] = useState("All");
  const items = Object.entries(groups).flatMap(([name, projects]) =>
    filter === "All" || filter === name ? [...projects] : []);
  return (
    <section id="work" className="block-section">
      <div className="wrap">
        <Reveal>
          <p className="kicker">01 / Projects</p>
          <h2>Selected work</h2>
        </Reveal>
        <div className="projects">
          {featured.map(p => (
            <Reveal key={p.id}>
              <article>
                <button className="project-cover" onClick={() => select(p)} aria-label={"View " + p.name + " case study"}>
                  <img src={`/work/${p.id}.svg`} loading="lazy" alt="" width="680" height="365" />
                  <span>{p.kind}</span>
                  <span className="round"><Plus /></span>
                </button>
                <button className="project-title" onClick={() => select(p)}>{p.name} <ArrowUpRight /></button>
                <p>{p.tagline}</p>
                <ul>{p.stack.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
        <details className="archive">
          <summary>More projects <ChevronDown /></summary>
          <div className="filters" role="group" aria-label="Filter project archive">
            {["All", ...Object.keys(groups)].map(category => (
              <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>
                {category}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {items.map(p => "detail" in p ?
              <button className="row" key={p.name} onClick={() => select(p)}>
                <strong>{p.name}</strong><span>{p.tagline}</span><Plus />
              </button> :
              <a className="row" key={p.name} href={p.href} target="_blank" rel="noreferrer">
                <strong>{p.name}</strong><span>{p.note}</span><ArrowUpRight />
              </a>
            )}
          </div>
        </details>
        <a className="inline-link" href={site.links.github + "?tab=repositories"} target="_blank" rel="noreferrer">
          All repositories on GitHub <ArrowUpRight />
        </a>
      </div>
      <ProjectDialog project={selected} onClose={() => select(null)} />
    </section>
  );
}
