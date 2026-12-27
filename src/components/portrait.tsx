"use client";

import { useEffect, useRef } from "react";

const W = 420, H = 514;
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const lightOnDark = ["#475477", "#6984bc", "#8699c4", "#a7bff3", "#bdceff", "#d5e2ff", "#eef6ff", "#ffffff"];

const inkOnPaper = ["#adbbd3", "#90a2be", "#7487a5", "#506183", "#334363", "#202e47", "#0b1426", "#040814"];

type Point = { x: number; y: number; dx: number; dy: number; size: number; delay: number; shade: number };

function cloud(weights: Uint8Array, dark: boolean) {
  const points: Point[] = [];
  // Deterministic placement keeps the face stable across resizes and replays.
  let seed = 2336;
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296);
  for (let i = 0; i < weights.length; i++) {
    if (!weights[i]) continue;
    // On paper, lay down more ink in the shadows and leave highlights bare.
    const tone = weights[i] / 255;
    const row = Math.floor(i / W);
    const col = i % W;
    // The source map fades to black around the shirt. Fade the ink there too.
    const fade = dark ? 1 : clamp((H - row) / 160) ** 2 * clamp(Math.min(col, W - col) / 45);
    const weight = dark ? tone : (1 - tone) ** 1.75;
    if (random() > fade * (.16 + weight * .89)) continue;
    const x = col - 215 + random() - .5;
    const y = row - 18 + random() - .5;
    const angle = random() * Math.PI * 2;
    const dist = 130 + random() ** 2 * 960;
    const haze = random() < .085 ? random() ** 3 * 115 : 0;
    const intensity = random() * .55 + weight * .58;
    points.push({
      x: x + haze * Math.cos(angle), y: y + haze * Math.sin(angle),
      dx: dist * Math.cos(angle), dy: dist * Math.sin(angle) * .78,
      size: (.53 + random() * .56) * (.63 + weight * .50),
      delay: random() * .53 + Math.abs(x) * .00065,
      shade: Math.min(7, Math.floor(intensity * 7)),
    });
  }
  return points.sort((a,b) => a.shade - b.shade);
}

export function Portrait({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const skip = useRef(!playing);
  useEffect(() => {
    skip.current = !playing;
  }, [playing]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const settled = document.createElement("canvas");
    const buffer = settled.getContext("2d")!;
    const elapsed = canvas.parentElement?.querySelector(".identity")?.getAnimations()[0]?.currentTime;
    const start = performance.now() - Number(elapsed ?? 0);
    let width = 0, height = 0, scale = 1, top = 0, frame = 0, last = -100;
    let visible = true, disposed = false;
    let dark = document.documentElement.classList.contains("dark");
    let weights: Uint8Array | undefined;
    let points: ReturnType<typeof cloud> = [];
    const stars = Array.from({ length: 2100 }, () => ({
      x: Math.random(), y: Math.random(), phase: Math.random() * 6.28,
      size: .24 + Math.random() ** 4 * 1.28,
    }));
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    function drawFace(c: CanvasRenderingContext2D, progress: number) {
      c.save();
      c.translate(width / 2, top);
      c.scale(scale, scale);
      const palette = dark ? lightOnDark : inkOnPaper;
      c.globalCompositeOperation = dark ? "lighter" : "source-over";
      let shade = -1;
      for (const p of points) {
        if (p.shade !== shade) c.fillStyle = palette[shade = p.shade];
        const remain = 1 - clamp((progress - p.delay) * 2.45);
        const spread = remain ** 3;
        const bend = remain * (1 - remain) * .45;
        c.fillRect(p.x + p.dx * spread - p.dy * bend,
          p.y + p.dy * spread + p.dx * bend, p.size, p.size);
      }
      c.restore();
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(5_000_000 / (width * height)));
      canvas.width = settled.width = Math.round(width * ratio);
      canvas.height = settled.height = Math.round(height * ratio);
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      buffer.setTransform(ratio, 0, 0, ratio, 0, 0);
      // The chin meets the upper edge of the typography on every viewport.
      scale = Math.min(width / 365, height * .422 / 318);
      top = height * .565 - 318 * scale;
      drawFace(buffer, 1.1);
      // Diffuse some light into the gaps without losing the grain of the dots.
      buffer.save();
      buffer.filter = "blur(2px)";
      buffer.globalAlpha = .32;
      buffer.drawImage(settled, 0, 0, width, height);
      buffer.restore();
      schedule();
    }

    function render(now: number) {
      frame = 0;
      if (!visible || disposed) return;
      const t = reduced.matches ? 0 : (now - start) * .001;
      const progress = !skip.current && !reduced.matches ? (t - 2.2) / 1.74 : 1.1;
      if (!reduced.matches) schedule();
      if (!reduced.matches && now - last < (progress < 1.1 ? 15 : 32)) return;
      last = now;
      ctx!.clearRect(0, 0, width, height);
      if (progress < 0) return;
      const c = ctx!;
      pointer.x += (pointer.targetX - pointer.x) * .065;
      pointer.y += (pointer.targetY - pointer.y) * .065;
      c.fillStyle = dark ? "#ccdeff" : "#425980";
      const count = Math.min(stars.length, width * height / 610);
      for (let i = 0; i < count; i++) {
        const s = stars[i];
        const flicker = .53 + .28 * Math.sin(s.phase + t * 1.12);
        c.globalAlpha = flicker * clamp(progress * 3) * (.33 + s.size * .32);
        c.fillRect(s.x * width + (pointer.x * 10 + Math.cos(s.phase + t * .22) * 4) * s.size,
          (s.y * height - t * s.size * 1.8 % height + height) % height + pointer.y * 9 * s.size,
          s.size, s.size);
      }
      c.globalAlpha = clamp(progress * 3.2);
      c.save();
      c.translate(pointer.x * 4, pointer.y * 3);
      if (progress < 1.1) drawFace(c, progress);
      if (progress > .92) {
        c.globalAlpha = clamp((progress - .92) / .18);
        c.drawImage(settled, 0, 0, width, height);
      }
      if (progress >= 1) {
        // Small drifting highlights over the cached high-density cloud.
        for (let i = 0; i < points.length; i += 57) {
          const p = points[i];
          const phase = i * 2.31 + t * 1.7;
          c.globalAlpha = (.5 + .5 * Math.sin(phase)) ** 4 * .85;
          c.fillRect(width / 2 + p.x * scale + Math.cos(phase) * 3,
            top + p.y * scale + Math.sin(phase) * 4, 1.55, 1.55);
        }
      }
      c.restore();
    }

    function schedule() {
      if (visible && !frame && !disposed) frame = requestAnimationFrame(render);
    }
    function move(e: PointerEvent) {
      if (reduced.matches) return;
      pointer.targetX = e.clientX / width - .5;
      pointer.targetY = e.clientY / height - .5;
    }
    const bounds = new ResizeObserver(resize);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    const themeObserver = new MutationObserver(() => {
      const next = document.documentElement.classList.contains("dark");
      if (next === dark) return;
      dark = next;
      if (weights) {
        points = cloud(weights, dark);
        resize();
      }
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    bounds.observe(canvas);
    observer.observe(canvas);
    window.addEventListener("pointermove", move);
    reduced.addEventListener("change", schedule);
    fetch("/portrait.bin").then(r => r.arrayBuffer()).then(data => {
      if (disposed || data.byteLength !== W * H) return;
      weights = new Uint8Array(data);
      points = cloud(weights, dark);
      resize();
    }).catch(() => { /* Keep the star field if the portrait is unavailable. */ });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      bounds.disconnect();
      window.removeEventListener("pointermove", move);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  return <canvas className="portrait" ref={ref} aria-hidden="true" />;
}
