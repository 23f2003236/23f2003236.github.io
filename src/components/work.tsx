"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Github, Globe, Plus } from "lucide-react";
import { featured, moreProjects, site, type Project } from "@/lib/data";
import { ProjectDialog } from "./project-dialog";
import { Reveal } from "./reveal";

export function Work() {
  const [selected, select] = useState<Project | null>(null);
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
                <div className="project-meta">
                  <ul>{p.stack.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}</ul>
                  <div>
                    {p.links.live && <a href={p.links.live} target="_blank" rel="noreferrer" aria-label={p.name + " live demo"}><Globe size={17} /> Demo</a>}
                    <a href={p.links.github} target="_blank" rel="noreferrer" aria-label={p.name + " source code"}><Github size={17} /> Code</a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <details className="archive">
          <summary>More projects <ChevronDown /></summary>
          {moreProjects.map(p => (
            <a className="row" key={p.name} href={p.href} target="_blank" rel="noreferrer">
              <strong>{p.name}</strong><span>{p.note}</span><ArrowUpRight />
            </a>
          ))}
        </details>
        <a className="inline-link" href={site.links.github + "?tab=repositories"} target="_blank" rel="noreferrer">
          All repositories on GitHub <ArrowUpRight />
        </a>
      </div>
      <ProjectDialog project={selected} onClose={() => select(null)} />
    </section>
  );
}
