import { stackGroups } from "@/lib/data";
import { Reveal } from "./reveal";

const icons: Record<string, string> = {
  Python:"python", PyTorch:"pytorch", "scikit-learn":"scikitlearn", TypeScript:"typescript",
  FastAPI:"fastapi", Flask:"flask", Redis:"redis", "Next.js":"nextjs", React:"react",
  "Vue.js":"vuejs", "Tailwind CSS":"tailwindcss", "PostgreSQL (Neon)":"postgresql",
  "SQLite (WAL)":"sqlite", Git:"git", Linux:"linux"
};

export function Stack() {
  return (
    <section id="stack" className="block-section">
      <div className="wrap">
        <Reveal>
          <p className="kicker">03 / Toolkit</p>
          <h2>Stack I use</h2>
        </Reveal>
        <div className="tools">
          {stackGroups.map(group => (
            <Reveal key={group.title} className="tool-group">
              <h3>{group.title}</h3>
              <ul>{group.items.map(t => <li key={t}>
                {icons[t] && <img alt="" width={18} height={18} src={`/icons/${icons[t]}.svg`} />}
                {t}
              </li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
