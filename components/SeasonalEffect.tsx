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
  alt: string;
  alpha: number;
  dir: number;
  kind: number; // 0 = morcego / ovo, 1 = fantasma / coelho
};

const COLORS: Record<ThemeKey, string[]> = {
  natal: ["#ffffff", "#e6eef8", "#d7e4f3"],
  "ano-novo": ["#d4a72c", "#f0cf6e", "#c8161d", "#e9e2d0"],
  namorados: ["#c8161d", "#e8587a", "#f29bb0"],
  "namorados-br": ["#c8161d", "#e8587a", "#f29bb0"],
  pascoa: ["#f4b6c8", "#f7e08a", "#b9d8a0", "#b8d4f0", "#e3c9f0"],
  halloween: ["#4a2c6b", "#5b3a82", "#6a42a0"],
};
const STRIPES = ["#ffffff", "#e85d8a", "#6aa84f", "#4f86c6", "#f2b01e"];
const BUNNY_COLORS = ["#f6e3e8", "#efe6d6", "#e4eed8"];

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

function countFor(theme: ThemeKey, w: number): number {
  const per: Record<ThemeKey, number> = {
    natal: w / 16,
    "ano-novo": w / 22,
    namorados: w / 55,
    "namorados-br": w / 55,
    pascoa: w / 48,
    halloween: w / 150,
  };
  const cap = theme === "halloween" ? 12 : 70;
  const scale = w < 640 ? 0.6 : 1;
  return Math.max(4, Math.min(cap, Math.round(per[theme] * scale)));
}

function spawn(theme: ThemeKey, w: number, h: number, initial: boolean): Particle {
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
    color: pick(COLORS[theme]),
    alt: "#ffffff",
    alpha: 1,
    dir: 1,
    kind: 0,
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
    case "namorados-br":
      p.size = rnd(7, 15);
      p.vy = -rnd(22, 55);
      p.vx = rnd(-5, 5);
      p.alpha = rnd(0.25, 0.55);
      p.vrot = rnd(-0.4, 0.4);
      if (!initial) p.y = h + 20;
      break;
    case "pascoa":
      p.kind = Math.random() < 0.28 ? 1 : 0; // coelho
      p.size = p.kind ? rnd(9, 13) : rnd(5, 8);
      p.vy = rnd(22, 46);
      p.vx = rnd(-8, 8);
      p.alpha = rnd(0.8, 0.95);
      p.alt = pick(STRIPES);
      if (p.kind) p.color = pick(BUNNY_COLORS);
      if (!initial) p.y = -20;
      break;
    case "halloween":
      p.kind = Math.random() < 0.55 ? 0 : 1; // morcego ou fantasma
      p.dir = Math.random() < 0.5 ? 1 : -1;
      if (p.kind === 0) {
        p.size = rnd(8, 14);
        p.vx = p.dir * rnd(45, 95);
        p.alpha = 0.9;
        p.sway = rnd(14, 36);
      } else {
        p.size = rnd(9, 15);
        p.vx = p.dir * rnd(16, 36);
        p.alpha = 0.9;
        p.sway = rnd(8, 20);
      }
      p.y = rnd(h * 0.04, h * 0.94); // por toda a altura da página
      p.y0 = p.y;
      p.x = initial ? rnd(0, w) : p.dir > 0 ? -50 : w + 50;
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

function ghost(ctx: CanvasRenderingContext2D, s: number) {
  const w = (2 * s) / 3;
  ctx.beginPath();
  ctx.moveTo(-s, s);
  ctx.lineTo(-s, -s * 0.2);
  ctx.arc(0, -s * 0.2, s, Math.PI, 0);
  ctx.lineTo(s, s);
  ctx.quadraticCurveTo(s - w * 0.5, s * 0.65, s - w, s);
  ctx.quadraticCurveTo(s - w * 1.5, s * 1.35, s - w * 2, s);
  ctx.quadraticCurveTo(s - w * 2.5, s * 0.65, -s, s);
  ctx.closePath();
  ctx.fillStyle = "rgba(255,255,255,.93)";
  ctx.fill();
  ctx.strokeStyle = "rgba(100,80,140,.65)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = "#2b1a3d";
  ctx.beginPath();
  ctx.arc(-s * 0.36, -s * 0.28, s * 0.13, 0, Math.PI * 2);
  ctx.arc(s * 0.36, -s * 0.28, s * 0.13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, s * 0.12, s * 0.12, s * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
}

function eggPath(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, -s * 1.1);
  ctx.bezierCurveTo(s * 0.85, -s * 0.9, s * 0.95, s * 0.9, 0, s);
  ctx.bezierCurveTo(-s * 0.95, s * 0.9, -s * 0.85, -s * 0.9, 0, -s * 1.1);
  ctx.closePath();
}

// Ovo de Páscoa com riscas.
function egg(ctx: CanvasRenderingContext2D, s: number, base: string, stripe: string) {
  eggPath(ctx, s);
  ctx.fillStyle = base;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = stripe;
  ctx.fillRect(-s, -s * 0.45, s * 2, s * 0.22);
  ctx.fillRect(-s, s * 0.05, s * 2, s * 0.3);
  ctx.fillRect(-s, s * 0.6, s * 2, s * 0.14);
  ctx.restore();
  eggPath(ctx, s);
  ctx.strokeStyle = "rgba(120,90,80,.45)";
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

function bunny(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.strokeStyle = "rgba(120,90,80,.55)";
  ctx.lineWidth = 0.9;
  const shape = (draw: () => void) => {
    ctx.beginPath();
    draw();
    ctx.fill();
    ctx.stroke();
  };
  shape(() => ctx.ellipse(-s * 0.32, -s * 1.3, s * 0.18, s * 0.62, -0.15, 0, Math.PI * 2)); // orelhas
  shape(() => ctx.ellipse(s * 0.32, -s * 1.3, s * 0.18, s * 0.62, 0.15, 0, Math.PI * 2));
  shape(() => ctx.ellipse(0, s * 0.45, s * 0.7, s * 0.6, 0, 0, Math.PI * 2)); // corpo
  shape(() => ctx.arc(s * 0.68, s * 0.6, s * 0.2, 0, Math.PI * 2)); // rabo
  shape(() => ctx.arc(0, -s * 0.45, s * 0.55, 0, Math.PI * 2)); // cabeça
  ctx.fillStyle = "#4a3a38";
  ctx.beginPath();
  ctx.arc(-s * 0.2, -s * 0.5, s * 0.07, 0, Math.PI * 2);
  ctx.arc(s * 0.2, -s * 0.5, s * 0.07, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8879e";
  ctx.beginPath();
  ctx.arc(0, -s * 0.33, s * 0.07, 0, Math.PI * 2);
  ctx.fill();
}

// Efeito decorativo: partículas leves num canvas por cima da página (sem apanhar cliques).
export default function SeasonalEffect({ theme: themeKey }: { theme: ThemeKey }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const theme: ThemeKey = themeKey === "namorados-br" ? "namorados" : themeKey; // mesmo visual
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
          ctx.rotate(Math.sin(p.phase * 0.8) * 0.35);
          if (p.kind) bunny(ctx, p.size, p.color);
          else egg(ctx, p.size, p.color, p.alt);
          break;
        case "halloween":
          if (p.kind === 0) bat(ctx, p.size, Math.sin(p.phase));
          else ghost(ctx, p.size);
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
        const speed = theme === "halloween" ? (p.kind === 0 ? 9 : 2.2) : 1.2;
        p.phase += dt * speed;
        p.rot += p.vrot * dt;
        if (theme === "halloween") {
          p.x += p.vx * dt;
          p.y = p.y0 + Math.sin(p.phase * (p.kind === 0 ? 0.25 : 1)) * p.sway;
        } else {
          p.x += (p.vx + Math.sin(p.phase) * p.sway * 0.5) * dt;
          p.y += p.vy * dt;
        }
        const out =
          theme === "namorados" ? p.y < -30 : theme === "halloween" ? (p.dir > 0 ? p.x > w + 60 : p.x < -60) : p.y > h + 30;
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
  }, [themeKey]);

  return <canvas ref={ref} className="season-effect" aria-hidden="true" />;
}
