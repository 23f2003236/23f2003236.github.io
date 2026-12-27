import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/data";
import { Reveal } from "./reveal";

export function About() {
  return (
    <section id="about" className="block-section">
      <Reveal className="wrap split">
        <div>
          <p className="kicker">02 / About</p>
          <h2>Hi, I’m Rohan.</h2>
          <a className="pill" href={site.resumePath} target="_blank" rel="noopener noreferrer">View résumé <ArrowUpRight /></a>
        </div>
        <div className="bio">
          <p>I’m an AI/ML engineer based in Bihar, India. I study Data Science and Applications at IIT Madras and build agents that can check their own work.</p>
          <p>I like testing what a model actually learned. On Smart MCQ Solver, 267 questions appeared in both the training and test sets. That overlap made me rethink how I compared models.</p>
          <p>On Scout AI, I built a verification step that sends the agent back to search when the evidence is thin. My <a href="https://23f2003236.github.io/AI-Engineering/">AI Engineering Atlas <ArrowUpRight /></a> explains ideas like retrieval and fine-tuning in Hinglish.</p>
        </div>
      </Reveal>
    </section>
  );
}
