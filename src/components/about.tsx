import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/lib/data";
import { Reveal } from "./reveal";

export function About() {
  return (
    <section id="about" className="block-section">
      <Reveal className="wrap split">
        <div>
          <p className="kicker">02 / About</p>
          <h2>Hi, I’m Rohan.</h2>
          <a className="pill" href={site.resumePath} download>Download résumé <Download /></a>
        </div>
        <div className="bio">
          <p>I study Data Science and Applications at IIT Madras. I build AI agents, train models and write the software that puts them in people’s hands.</p>
          <p>My first question after a good score is usually “What did I miss?” On Smart MCQ Solver, I found 267 questions shared between the training and test sets. That changed how I compared the models.</p>
          <p>I also write about what I learn. My <a href="https://23f2003236.github.io/AI-Engineering/">AI Engineering Atlas <ArrowUpRight /></a> explains ideas like retrieval and fine-tuning in Hinglish.</p>
        </div>
      </Reveal>
    </section>
  );
}
