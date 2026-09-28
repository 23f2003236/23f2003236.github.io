import { Reveal } from "@/components/reveal";

const d = (n: string) => `/icons/${n}.svg`;

const tools = [
  { name: "Python", icon: d("python") },
  { name: "PyTorch", icon: d("pytorch") },
  { name: "scikit-learn", icon: d("scikitlearn") },
  { name: "FastAPI", icon: d("fastapi") },
  { name: "Flask", icon: d("flask") },
  { name: "Next.js", icon: d("nextjs") },
  { name: "React", icon: d("react") },
  { name: "Vue.js", icon: d("vuejs") },
  { name: "TypeScript", icon: d("typescript") },
  { name: "PostgreSQL", icon: d("postgresql") },
  { name: "SQLite", icon: d("sqlite") },
  { name: "Redis", icon: d("redis") },
  { name: "Tailwind", icon: d("tailwindcss") },
  { name: "Git", icon: d("git") },
  { name: "Linux", icon: d("linux") },
];

export function Stack() {
  const row = [...tools, ...tools];
  return (
    <section id="stack" aria-labelledby="stack-title" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Reveal>
          <h2 id="stack-title" className="display text-3xl font-semibold tracking-tight">
            Stack I use
          </h2>
          <p className="mt-2 text-muted-foreground">
            Languages, frameworks and tools across ML pipelines and full-stack apps.
          </p>
        </Reveal>
      </div>
      <div className="overflow-hidden pb-20 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="stack-marquee flex w-max gap-4">
          {row.map((t, i) => (
            <li
              key={i}
              aria-hidden={i >= tools.length}
              className="flex items-center gap-3 rounded-lg border border-line-strong bg-card px-5 py-3 text-sm font-medium"
            >
              <img src={t.icon} alt="" width={22} height={22} className="h-[22px] w-[22px]" />
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
