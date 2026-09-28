import { FileDown, Mail } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/data";

const contents = [
  "Professional summary",
  "Education — IIT Madras",
  "Technical skills — 6 groups",
  "4 selected projects with verified outcomes",
  "Additional projects — 5, compressed",
];

export function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-title"
      className="scroll-mt-20 border-t border-border bg-[#0b0d11]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <p className="kicker">06 / Résumé</p>
              <h2
                id="resume-title"
                className="display mt-4 text-4xl font-semibold tracking-tight md:text-5xl"
              >
                One page. Zero fluff.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                An ATS-friendly, single-page PDF generated from the same verified facts as
                this site — education, stack, four deeply documented projects, and a
                compressed view of the rest. No invented experience, no padding.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={site.resumePath}
                  download="Rohan-Kumar-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-md bg-foreground px-5 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-85"
                >
                  <FileDown className="h-4 w-4" aria-hidden />
                  Download résumé (PDF)
                </a>
                <a
                  href={site.links.email}
                  className="inline-flex items-center gap-2 rounded-md border border-line-strong px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  Request a tailored copy
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="surface rounded-lg p-6 md:p-7" aria-label="Résumé contents">
              <p className="kicker mb-4">Inside the PDF</p>
              <ul className="divide-y divide-border">
                {contents.map((c, i) => (
                  <li
                    key={c}
                    className="flex items-baseline gap-3 py-2.5 text-[13px] text-foreground/85"
                  >
                    <span className="font-mono text-[10px] text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[10.5px] leading-relaxed text-muted-foreground/70">
                format: A4 · serif · selectable text · print-ready
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
