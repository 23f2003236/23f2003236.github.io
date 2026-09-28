import { Reveal } from "@/components/reveal";

const rows = [
  { model: "TF-IDF + Logistic Regression", note: "Baseline", score: "0.7511" },
  { model: "BiLSTM (from scratch)", note: "Sequence model", score: "0.7540" },
  { model: "DeBERTa-v3-small", note: "Fine-tuned transformer", score: "0.7544" },
  { model: "RoBERTa-base", note: "Fine-tuned transformer", score: "0.7544" },
  { model: "Weighted rank-vote ensemble", note: "All four combined", score: "0.7602", best: true },
];

export function Competitions() {
  return (
    <section id="competitions" aria-labelledby="comp-title" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Reveal>
          <h2 id="comp-title" className="display text-3xl font-semibold tracking-tight">
            Competitions
          </h2>
          <p className="mt-2 text-muted-foreground">
            Smart MCQ Solver Challenge: pick the top 3 of 5 options, scored by MAP@3.
          </p>
          <div className="mt-8 overflow-x-auto rounded-lg border border-line-strong">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-card text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Model</th>
                  <th className="px-4 py-3 font-medium">Approach</th>
                  <th className="px-4 py-3 text-right font-medium">MAP@3</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.model} className={"border-t border-border " + (r.best ? "bg-brand-dim" : "")}>
                    <td className="px-4 py-3 font-medium">{r.model}</td>
                    <td className="px-4 py-3 text-muted-foreground">{r.note}</td>
                    <td className={"px-4 py-3 text-right font-mono " + (r.best ? "text-brand" : "")}>{r.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
