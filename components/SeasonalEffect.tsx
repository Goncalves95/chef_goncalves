"use client";

import { useEffect, useRef } from "react";
import type { ThemeKey } from "@/lib/themes";

type Particle = {
  x: number;
  y: number;
  y0: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  phase: number;
  sway: number;
  color: string;
  alpha: number;
  dir: number;
};

const COLORS: Record<ThemeKey, string[]> = {
  "namorados-br": ["#c8161d", "#e8587a", "#f29bb0"],
  natal: ["#ffffff", "#e6eef8", "#d7e4f3"],
  "ano-novo": ["#d4a72c", "#f0cf6e", "#c8161d", "#e9e2d0"],
  namorados: ["#c8161d", "#e8587a", "#f29bb0"],
  pascoa: ["#f4b6c8", "#f7e08a", "#b9d8a0", "#b8d4f0"],
  halloween: ["#2b1a3d", "#3b2354", "#4a2c6b"],
};

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

function countFor(theme: ThemeKey, w: number): number {
  const per: Record<ThemeKey, number> = {
    natal: w / 16,
    "ano-novo": w / 22,
    namorados: w / 55,
    "namorados-br": w / 55,
    pascoa: w / 40,
    halloween: w / 190,
  };
  const cap = theme === "halloween" ? 9 : 70;
  const scale = w < 640 ? 0.6 : 1;
  return Math.max(4, Math.min(cap, Math.round(per[theme] * scale)));
}

function spawn(theme: ThemeKey, w: number, h: number, initial: boolean): Particle {
  const colors = COLORS[theme];
  const p: Particle = {
    x: rnd(0, w),
    y: initial ? rnd(0, h) : 0,
    y0: 0,
    vx: 0,
    vy: 0,
    size: 3,
    rot: rnd(0, Math.PI * 2),
    vrot: rnd(-1.5, 1.5),
    phase: rnd(0, Math.PI * 2),
    sway: rnd(10, 30),
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 1,
    dir: 1,
  };
  switch (theme) {
    case "natal":
      p.size = rnd(1.6, 4.2);
      p.vy = rnd(28, 70) * (p.size / 3);
      p.vx = rnd(-6, 6);
      p.alpha = rnd(0.6, 0.95);
      if (!initial) p.y = -10;
      break;
    case "ano-novo":
      p.size = rnd(3, 6.5);
      p.vy = rnd(45, 100);
      p.vx = rnd(-12, 12);
      p.vrot = rnd(-4, 4);
      p.alpha = rnd(0.7, 1);
      if (!initial) p.y = -10;
      break;
    case "namorados":
      p.size = rnd(7, 15);
      p.vy = -rnd(22, 55);
      p.vx = rnd(-5, 5);
      p.alpha = rnd(0.25, 0.55);
      p.vrot = rnd(-0.4, 0.4);
      if (!initial) p.y = h + 20;
      break;
    case "pascoa":
      p.size = rnd(4, 8);
      p.vy = rnd(22, 48);
      p.vx = rnd(-8, 8);
      p.alpha = rnd(0.6, 0.9);
      if (!initial) p.y = -10;
      break;
    case "halloween":
      p.size = rnd(8, 14);
      p.dir = Math.random() < 0.5 ? 1 : -1;
      p.vx = p.dir * rnd(45, 95);
      p.alpha = 0.85;
      p.sway = rnd(14, 36);
      p.y = rnd(h * 0.06, h * 0.55);
      p.y0 = p.y;
      p.x = initial ? rnd(0, w) : p.dir > 0 ? -40 : w + 40;
      break;
  }
  return p;
}

function heart(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(s, -s * 0.3, s * 0.55, -s * 1.05, 0, -s * 0.45);
  ctx.bezierCurveTo(-s * 0.55, -s * 1.05, -s, -s * 0.3, 0, s * 0.35);
  ctx.fill();
}

function bat(ctx: CanvasRenderingContext2D, s: number, flap: number) {
  const w = 1 + 0.35 * flap;
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(0, -0.2);
  ctx.quadraticCurveTo(0.6, -1.0 * w, 1.6, -0.4 * w);
  ctx.quadraticCurveTo(1.3, -0.1 * w, 1.1, 0.35);
  ctx.quadraticCurveTo(0.8, 0.1, 0.5, 0.4);
  ctx.quadraticCurveTo(0.25, 0.1, 0, 0.5);
  ctx.quadraticCurveTo(-0.25, 0.1, -0.5, 0.4);
  ctx.quadraticCurveTo(-0.8, 0.1, -1.1, 0.35);
  ctx.quadraticCurveTo(-1.3, -0.1 * w, -1.6, -0.4 * w);
  ctx.quadraticCurveTo(-0.6, -1.0 * w, 0, -0.2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath(); // orelhas
  ctx.moveTo(-0.22, -0.2);
  ctx.lineTo(-0.15, -0.62);
  ctx.lineTo(0, -0.28);
  ctx.lineTo(0.15, -0.62);
  ctx.lineTo(0.22, -0.2);
  ctx.closePath();
  ctx.fill();
}

// Efeito decorativo: partículas leves num canvas por cima da página (sem apanhar cliques).
export default function SeasonalEffect({ theme: themeKey }: { theme: ThemeKey }) {
  const theme: ThemeKey = themeKey === "namorados-br" ? "namorados" : themeKey; // mesmo visual
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let last = performance.now();

    const setup = (force: boolean) => {
      const nw = window.innerWidth;
      const nh = window.innerHeight;
      if (!force && nw === w && Math.abs(nh - h) < 150) return; // barra do telemóvel a mexer
      w = nw;
      h = nh;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: countFor(theme, w) }, () => spawn(theme, w, h, true));
    };

    const draw = (p: Particle) => {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.save();
      ctx.translate(p.x, p.y);
      switch (theme) {
        case "natal":
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(120,150,190,.55)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
          break;
        case "ano-novo":
          ctx.rotate(p.rot);
          ctx.scale(1, Math.cos(p.phase * 2));
          ctx.fillRect(-p.size, -p.size * 0.4, p.size * 2, p.size * 0.8);
          break;
        case "namorados":
          ctx.rotate(Math.sin(p.rot) * 0.35);
          heart(ctx, p.size);
          break;
        case "pascoa":
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          break;
        case "halloween":
          bat(ctx, p.size, Math.sin(p.phase));
          break;
      }
      ctx.restore();
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.phase += dt * (theme === "halloween" ? 9 : 1.2);
        p.rot += p.vrot * dt;
        if (theme === "halloween") {
          p.x += p.vx * dt;
          p.y = p.y0 + Math.sin(p.phase * 0.25) * p.sway;
        } else {
          p.x += (p.vx + Math.sin(p.phase) * p.sway * 0.5) * dt;
          p.y += p.vy * dt;
        }
        const out =
          theme === "namorados" ? p.y < -30 : theme === "halloween" ? (p.dir > 0 ? p.x > w + 50 : p.x < -50) : p.y > h + 20;
        if (out) {
          p = spawn(theme, w, h, false);
          particles[i] = p;
        }
        draw(p);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const onResize = () => setup(false);

    setup(true);
    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, [theme]);

  return <canvas ref={ref} className="season-effect" aria-hidden="true" />;
}
