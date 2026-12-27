"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Github, Globe2, Linkedin, RotateCcw, SkipForward } from "lucide-react";
import { site } from "@/lib/data";
import { Portrait } from "./portrait";
import { Nav } from "./nav";

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <span className="timezone"><Globe2 size={15} /> Bihar, India &nbsp; {time} IST</span>;
}

function Letters({ text }: { text: string }) {
  return [...text].map((letter, i) => (
    <span key={i} style={{ "--i": i } as CSSProperties}>{letter}</span>
  ));
}

export function Hero() {
  const [run, setRun] = useState(1);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    const skip = () => setPlaying(false);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Tab") skip();
    };
    const id = setTimeout(skip, location.hash || motion.matches || scrollY > 0 ? 0 : 4110);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", skip, { once: true });
    return () => {
      clearTimeout(id);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", skip);
    };
  }, [run]);

  return (
    <section id="home" aria-label="Introduction" className={playing ? "hero playing" : "hero"}>
      <Nav />
      <div className="stage" key={run}>
        <Portrait playing={playing} />
        {playing && <div className="opener" aria-hidden="true">
          <div className="spark" />
          <div className="intro-name"><Letters text="ROHAN KUMAR" /></div>
        </div>}
        <div className="identity">
          <h1 aria-label="Rohan Kumar — Portfolio">
            <span aria-hidden="true" className="headline"><Letters text="PORTFOLIO" /></span>
          </h1>
          <div className="roles">
            <div className="profile-title">
              <p><strong>AI/ML</strong> Engineer</p>
              <div>Data Science Student <span aria-hidden="true">|</span> Agentic AI Developer</div>
            </div>
            <div className="actions">
              <a className="round" aria-label="GitHub" href={site.links.github} target="_blank" rel="noreferrer"><Github /></a>
              <a className="round" aria-label="LinkedIn" href={site.links.linkedin} target="_blank" rel="noreferrer"><Linkedin /></a>
              <a className="pill light" href="#contact">Let’s talk <ArrowUpRight /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-base">
        <button className="replay" onClick={() => {
          if (playing) setPlaying(false);
          else { setRun(run + 1); setPlaying(true); }
        }}>
          {playing ? <><SkipForward size={15} /> Skip intro</> : <><RotateCcw size={15} /> Replay intro</>}
        </button>
        <a className="scroll" href="#work" aria-label="Scroll to selected work"><ArrowDown size={21} strokeWidth={1.5} /></a>
        <Clock />
      </div>
    </section>
  );
}
