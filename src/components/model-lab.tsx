"use client";

import { useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { solver } from "@/lib/data";

// The sample ballots come from Smart MCQ Solver's src/ensemble.py docstring.
const models = [
  { name: "TF-IDF", votes: "BAD", weight: 15 },
  { name: "BiLSTM", votes: "BDC", weight: 20 },
  { name: "DeBERTa", votes: "BAC", weight: 40 },
  { name: "RoBERTa", votes: "ABD", weight: 25 },
];
const defaults = models.map(m => m.weight);

function rank(weights: number[]) {
  const total = weights.reduce((a, b) => a + b, 0);
  if (!total) return [];
  const scores = new Map<string, number>();
  models.forEach(({ votes }, i) => {
    if (!weights[i]) return;
    [...votes].forEach((letter, position) => {
      const vote = weights[i] / total / (position + 1);
      scores.set(letter, (scores.get(letter) ?? 0) + vote);
    });
  });
  return [...scores.entries()].sort((a, b) => b[1] - a[1]);
}

export function ModelLab() {
  const [weights, setWeights] = useState(defaults);
  const ranking = rank(weights);
  return (
    <section id="lab" className="block-section">
      <div className="wrap">
        <p className="kicker">02 / Model lab</p>
        <h2>Four models, one vote.</h2>
        <p className="section-lead">My Smart MCQ Solver scored <strong>0.7602 MAP@3</strong> on the leaderboard.
          Each model picks three answers. Move the sliders to see how their votes change the final ranking.</p>
        <div className="experiment">
          <div className="weights">
            <div className="lab-top">
              <h3>Model weights</h3>
              <button onClick={() => setWeights(defaults)}><RotateCcw size={14} /> Reset</button>
            </div>
            {models.map((model, index) => (
              <label key={model.name}>
                <span>{model.name}</span>
                <span className="ballot" aria-label={"Ranked answers " + [...model.votes].join(", ")}>{[...model.votes].join("  ")}</span>
                <input type="range" min="0" max="100" aria-label={model.name + " weight"} value={weights[index]}
                  onChange={event => setWeights(weights.map((w, i) => i === index ? Number(event.target.value) : w))} />
                <span>{weights[index]}</span>
              </label>
            ))}
          </div>
          <div className="results">
            <div className="lab-top"><h3>Combined ranking</h3><span className="kicker">Sample votes</span></div>
            <div className="rank-list" aria-live="polite" aria-atomic="true">
              {!ranking.length && <p>Raise a weight to see the ranking.</p>}
              {ranking.map(([letter, score], i) => (
                <div key={letter} className={i === 0 ? "winner" : ""}>
                  <span>{letter}</span><div><i style={{width: score * 100 + "%"}} /></div>
                  <span>{score.toFixed(3)}</span>
                </div>
              ))}
            </div>
            <p className="prediction">Top three <strong>{ranking.slice(0,3).map(([letter]) => letter).join(" → ") || "—"}</strong></p>
          </div>
        </div>
        <div className="lab-notes">
          <p>First place gets the full weight, second gets half, and third gets a third. Each bar shows the sum divided by the total weight. The leaderboard score stays fixed.</p>
          <a className="inline-link" href={solver.links.github + "/blob/HEAD/src/ensemble.py"} target="_blank" rel="noreferrer">See the Python code <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
