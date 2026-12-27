"use client";

import { useEffect, useRef, useState } from "react";
import { Database, Github, Search, Volume2, VolumeX, Workflow } from "lucide-react";

const categories = ["All", "AI/ML", "Agentic AI", "Data", "Tools"];
const tools = [
  ["Python", "AI/ML", "python"],
  ["PyTorch", "AI/ML", "pytorch"],
  ["scikit-learn", "AI/ML", "scikitlearn"],
  ["Transformers", "AI/ML", "huggingface-color"],
  ["Weights & Biases", "AI/ML", "weightsandbiases"],
  ["Gradio", "AI/ML", "gradio-color"],
  ["Streamlit", "AI/ML", "streamlit"],
  ["LangGraph", "Agentic AI", "langgraph"],
  ["LangChain", "Agentic AI", "langchain"],
  ["MCP", "Agentic AI", "mcp"],
  ["Grok API", "Agentic AI", "grok"],
  ["NVIDIA NIM", "Agentic AI", "nvidia"],
  ["RAG", "Agentic AI", Search],
  ["FastAPI", "Agentic AI", "fastapi"],
  ["Qdrant", "Data", "qdrant"],
  ["PostgreSQL", "Data", "postgresql"],
  ["SQLite", "Data", "sqlite"],
  ["Redis", "Data", "redis"],
  ["SQL", "Data", Database],
  ["JavaScript", "Tools", "javascript"],
  ["Docker", "Tools", "docker"],
  ["System Design", "Tools", Workflow],
  ["Git", "Tools", "git"],
  ["GitHub", "Tools", Github],
  ["Linux", "Tools", "linux"],
  ["Kaggle", "Tools", "kaggle"],
] as const;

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
  const { play, toggle, muted, ready } = useHoverSound();
  return (
    <section id="stack" className="block-section">
      <div className="wrap">
        <p className="kicker">03 / Toolkit</p>
        <div className="stack-heading">
          <h2>Tech stack</h2>
          <button type="button" className="round" aria-pressed={!muted && ready} aria-label="Stack sound" onClick={toggle}>
            {muted || !ready ? <VolumeX /> : <Volume2 />}
          </button>
        </div>
        <div className="filters stack-controls" role="group" aria-label="Filter tech stack">
          {categories.map(cat => (
            <button key={cat} aria-pressed={filter === cat} onClick={() => setFilter(cat)}>{cat}</button>
          ))}
        </div>
        <div className="instruments">
          {tools.map(([name, category, Icon], i) => {
            if (filter !== "All" && filter !== category) return null;
            return (
              <button key={name} type="button"
                onPointerEnter={e => { if (e.pointerType === "mouse") void play(i); }}
                onClick={() => void play(i, true)}>
                {typeof Icon === "string"
                  ? <img alt="" width={21} height={21} src={`/icons/${Icon}.svg`} />
                  : <Icon size={20} />}
                {name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
