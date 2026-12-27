"use client";

import { useEffect, useRef, useState } from "react";
import {
  AudioLines, Brain, ChartNoAxesCombined, Database, Github, Link2, Network,
  PanelsTopLeft, Search, Cpu, Trophy, Volume2, VolumeX,
} from "lucide-react";


const categories = ["All", "AI/ML", "Agentic AI", "Data", "Tools"];
const tools = [
  ["Python", "AI/ML", "python", "Train models and build the research loop in Scout AI."],
  ["PyTorch", "AI/ML", "pytorch", "Train a bidirectional LSTM from scratch for Smart MCQ Solver."],
  ["scikit-learn", "AI/ML", "scikitlearn", "Set a baseline with TF-IDF and logistic regression."],
  ["Transformers", "AI/ML", "", "Fine-tune DeBERTa and RoBERTa to rank answer choices."],
  ["Weights & Biases", "AI/ML", "", "Track loss and MAP@3 across training runs."],
  ["Gradio", "AI/ML", "", "Serve the RoBERTa demo on Hugging Face Spaces."],
  ["LangGraph", "Agentic AI", "", "Connect planning, execution and citation checks in Scout AI."],
  ["LangChain", "Agentic AI", "", "Define tools and connect language models to agent workflows."],
  ["NVIDIA NIM", "Agentic AI", "", "Route planning and tool calls to different models."],
  ["RAG", "Agentic AI", "", "Retrieve relevant passages from project files in Cortex 5+."],
  ["FastAPI", "Agentic AI", "fastapi", "Stream agent steps and approvals to the Scout AI interface."],
  ["PostgreSQL", "Data", "postgresql", "Persist research runs, traces and checkpoints."],
  ["SQLite", "Data", "sqlite", "Store Scout AI runs locally during development."],
  ["Redis", "Data", "redis", "Cache hospital dashboard queries in HMS."],
  ["SQL", "Data", "", "Query structured records and join related data."],
  ["Git", "Tools", "git", "Version model code and experiment configurations."],
  ["GitHub", "Tools", "", "Publish project code and deploy this portfolio with Actions."],
  ["Linux", "Tools", "linux", "Run Python scripts and manage project environments."],
  ["Kaggle", "Tools", "", "Evaluate answer rankings on the Smart MCQ Solver leaderboard."],
] as const;
const glyphs: Record<string, typeof Brain> = {
  Transformers: Brain, "Weights & Biases": ChartNoAxesCombined, Gradio: PanelsTopLeft,
  LangGraph: Network, LangChain: Link2, "NVIDIA NIM": Cpu, RAG: Search, SQL: Database,
  GitHub: Github, Kaggle: Trophy,
};

function useHoverSound() {
  const player = useRef<AudioContext | null>(null);
  const sample = useRef<Promise<AudioBuffer> | null>(null);
  const last = useRef(0);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false);

  function unlock() {
    if (!window.AudioContext) return;
    const ctx = player.current ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume().catch(() => {});
    if (!sample.current) {
      sample.current = fetch("/hover.wav").then(r => r.arrayBuffer()).then(data => ctx.decodeAudioData(data));
      sample.current.then(() => {
        if (player.current === ctx) setReady(true);
      }).catch(() => {
        if (player.current === ctx) sample.current = null;
      });
    }
  }

  useEffect(() => {
    try {
      if (localStorage.getItem("stack-muted") === "yes") {
        const id = requestAnimationFrame(() => setMuted(true));
        return () => cancelAnimationFrame(id);
      }
    } catch { /* Storage is optional. */ }
  }, []);

  useEffect(() => {
    if (muted) return;
    // Browsers require a user gesture before they allow hover audio.
    const start = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".stack-heading button")) return;
      if (navigator.userActivation && !navigator.userActivation.isActive) return;
      unlock();
      window.removeEventListener("pointerup", start);
      window.removeEventListener("keydown", start);
    };
    window.addEventListener("pointerup", start, { once: true });
    window.addEventListener("keydown", start);
    return () => {
      window.removeEventListener("pointerup", start);
      window.removeEventListener("keydown", start);
      void player.current?.close();
      player.current = null;
      sample.current = null;
    };
  }, [muted]);

  async function play(index: number, gesture = false, preview = false) {
    if (!preview && (muted || performance.now() - last.current < 65)) return;
    if (gesture) unlock();
    const ctx = player.current;
    if (!ctx || !sample.current) return;
    last.current = performance.now();
    const buffer = await sample.current.catch(() => null);
    if (ctx.state !== "running" || !buffer) return;
    const note = ctx.createBufferSource();
    const volume = ctx.createGain();
    note.buffer = buffer;
    note.playbackRate.value = .74 + (index % 8) * .085;
    volume.gain.value = .27;
    note.connect(volume).connect(ctx.destination);
    note.start();
  }

  function toggle() {
    const enable = muted || !ready;
    try { localStorage.setItem("stack-muted", enable ? "no" : "yes"); } catch {}
    if (enable) void play(0, true, true);
    else setReady(false);
    setMuted(!enable);
  }
  return { play, toggle, muted, ready };
}

export function Stack() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(0);
  const { play, toggle, muted, ready } = useHoverSound();
  return (
    <section id="stack" className="block-section">
      <div className="wrap">
        <p className="kicker">04 / Toolkit</p>
        <div className="stack-heading">
          <h2>Tech stack</h2>
          <button type="button" className="pill" aria-pressed={!muted && ready} aria-label="Stack sound" onClick={toggle}>
            {muted ? <VolumeX /> : <Volume2 />} {muted ? "Sound off" : ready ? "Sound on" : "Enable sound"}
          </button>
        </div>
        <div className="stack-controls">
          <div className="filters" role="group" aria-label="Filter tech stack">
            {categories.map(cat => (
              <button key={cat} aria-pressed={filter === cat} onClick={() => {
                setFilter(cat);
                setActive(cat === "All" ? 0 : tools.findIndex(t => t[1] === cat));
              }}>{cat}</button>
            ))}
          </div>
          <span><AudioLines size={18} />{muted ? "Explore each tool" : ready ? "Hover or tap to play" : "Tap a tool to enable hover sound"}</span>
        </div>
        <div className="instruments">
          {tools.map(([name, category, icon], i) => {
            if (filter !== "All" && filter !== category) return null;
            const Glyph = glyphs[name];
            return (
              <button key={name} aria-pressed={active === i}
                onPointerEnter={e => {
                  if (e.pointerType === "mouse") { setActive(i); void play(i); }
                }}
                onFocus={() => setActive(i)}
                onClick={() => { setActive(i); void play(i, true); }}>
                {icon ? <img alt="" width={21} height={21} src={`/icons/${icon}.svg`} /> : <Glyph size={20} />}
                {name}
              </button>
            );
          })}
        </div>
        <p className="tool-use"><strong>{tools[active][0]}</strong>{tools[active][3]}</p>
      </div>
    </section>
  );
}
