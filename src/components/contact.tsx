import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/data";

const footerLinks = [
  { label: "GitHub", href: site.links.github, icon: Github },
  { label: "LinkedIn", href: site.links.linkedin, icon: Linkedin },
  { label: "Kaggle", href: site.links.kaggle, icon: ArrowUpRight },
  { label: "Email", href: site.links.email, icon: Mail },
];

export function Contact() {
  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-20 border-t border-border"
      >
        <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-36">
          <Reveal>
            <p className="kicker">07 / Contact</p>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="contact-title"
              className="display mt-6 max-w-3xl text-[clamp(2.6rem,7vw,5rem)] font-bold leading-[1.02] tracking-tight"
            >
              Let&apos;s build something{" "}
              <span className="text-brand">worth deploying.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Internships, collaborations, or a hard problem you want an extra engineer
              on — my inbox is open and I read everything.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={site.links.email}
                className="inline-flex items-center gap-2 rounded-md bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
              >
                <Mail className="h-4 w-4" aria-hidden />
                rohanobroy17@gmail.com
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line-strong px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Connect on LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="display text-sm font-semibold text-foreground">Rohan Kumar</p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
                AI/ML Engineer · Full-Stack Developer
              </p>
              <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-muted-foreground/70">
                3rd-year B.S. Data Science &amp; Applications, Indian Institute of
                Technology Madras.
              </p>
            </div>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {footerLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground transition-colors hover:text-brand"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[10.5px] text-muted-foreground/70">
              © 2026 Rohan Kumar
            </p>
            <p className="font-mono text-[10.5px] text-muted-foreground/70">
              Designed &amp; engineered by Rohan Kumar — Next.js · Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
