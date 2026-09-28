"use client";

import Image from "next/image";
import { Download, FolderOpen, Github, Linkedin, Mail, Trophy } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { scrollToSection } from "@/components/command-palette";
import { site } from "@/lib/data";

const socials = [
  { label: "GitHub", href: site.links.github, icon: Github },
  { label: "LinkedIn", href: site.links.linkedin, icon: Linkedin },
  { label: "Kaggle", href: site.links.kaggle, icon: Trophy },
  { label: "Email", href: site.links.email, icon: Mail },
];

export function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="relative overflow-hidden">
      <div aria-hidden className="bg-blueprint pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center px-6 pb-16 pt-28 md:px-10">
        <Reveal>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
            <Image
              src={site.avatar}
              alt="Rohan Kumar"
              width={160}
              height={160}
              priority
              className="h-28 w-28 shrink-0 rounded-full border border-line-strong bg-white object-cover sm:h-40 sm:w-40 lg:h-48 lg:w-48"
            />
            <div>
              <h1 className="display text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-none tracking-tight">
                {site.name}
              </h1>
              <p className="mt-4 text-xl font-medium leading-snug text-foreground sm:text-2xl">
                {site.positioning[0]}
                <span className="block text-muted-foreground">{site.positioning[1]}</span>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            I build machine learning models, AI agents and the web applications around them.
            Each project is designed, implemented, evaluated and deployed, from Kaggle
            competition work to full-stack systems.
          </p>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={site.resumePath}
              download="Rohan-Kumar-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-5 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
            >
              <Download className="h-4 w-4" aria-hidden /> Resume / CV
            </a>
            <button
              onClick={() => scrollToSection("work")}
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              <FolderOpen className="h-4 w-4" aria-hidden /> Explore projects
            </button>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <ul className="mt-8 flex items-center gap-3" aria-label="Profiles">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-line-strong text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
