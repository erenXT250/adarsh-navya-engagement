import React, { useEffect, useRef } from "react";

export type EffectDensity = "full" | "subtle";

interface FloatingPetalsCanvasProps {
  active: boolean;
  running?: boolean;
  density?: EffectDensity;
  className?: string;
  testId?: string;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  depth: number;
  vy: number;
  vxBase: number;
  windAmp: number;
  windFreq: number;
  windPhase: number;
  rotation: number;
  rotSpeed: number;
  tumblePhase: number;
  tumbleSpeed: number;
  opacity: number;
  spriteIdx: number;
}

function createPetalSprites(): HTMLCanvasElement[] {
  const palettes = [
    { base: "#ffffff", mid: "#f9ede7", tip: "#e9cabd", vein: "#d6a795" },
    { base: "#fffdfb", mid: "#f5e4dc", tip: "#e3beb0", vein: "#ce9b88" },
    { base: "#ffffff", mid: "#fbf0ea", tip: "#ebd0c4", vein: "#dab09e" },
    { base: "#fefbf9", mid: "#f3e0d7", tip: "#dfb5a4", vein: "#c9927f" },
  ];

  return palettes.map((pal, idx) => {
    const off = document.createElement("canvas");
    off.width = 56;
    off.height = 56;
    const ctx = off.getContext("2d");
    if (!ctx) return off;

    ctx.translate(28, 28);
    ctx.rotate((idx - 1.5) * 0.08);

    const grad = ctx.createRadialGradient(-3, -6, 2, 0, 2, 24);
    grad.addColorStop(0, pal.base);
    grad.addColorStop(0.65, pal.mid);
    grad.addColorStop(1, pal.tip);

    ctx.beginPath();
    if (idx % 2 === 0) {
      ctx.moveTo(0, -21);
      ctx.bezierCurveTo(14, -18, 19, -2, 13, 12);
      ctx.bezierCurveTo(8, 20, -4, 22, -11, 14);
      ctx.bezierCurveTo(-18, 4, -14, -17, 0, -21);
    } else {
      ctx.moveTo(0, -22);
      ctx.bezierCurveTo(12, -16, 16, 2, 9, 15);
      ctx.bezierCurveTo(4, 22, -6, 21, -11, 12);
      ctx.bezierCurveTo(-15, 0, -10, -16, 0, -22);
    }
    ctx.closePath();

    ctx.shadowColor = "rgba(184, 124, 104, 0.16)";
    ctx.shadowBlur = 4;
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.quadraticCurveTo(1.5, 0, 0, 14);
    ctx.strokeStyle = pal.vein;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 0.8;
    ctx.stroke();

    return off;
  });
}

function spawnPetal(
  width: number,
  height: number,
  initialScatter: boolean,
  density: EffectDensity
): Petal {
  const depth = 0.48 + Math.random() * 0.52;
  // Slow dreamy descent: 12-22 seconds across full height
  const fallDuration =
    density === "subtle" ? 14 + Math.random() * 9 : 12 + Math.random() * 10;
  const vy = (height + 80) / fallDuration;
  const size =
    (density === "subtle" ? 11 + Math.random() * 10 : 13 + Math.random() * 13) *
    depth;

  return {
    x: Math.random() * (width + 80) - 40,
    y: initialScatter
      ? Math.random() * (height + 60) - 40
      : -28 - Math.random() * 48,
    size,
    depth,
    vy,
    vxBase: (Math.random() - 0.38) * 10 * depth,
    windAmp: (9 + Math.random() * 15) * depth,
    windFreq: 0.32 + Math.random() * 0.4,
    windPhase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.48,
    tumblePhase: Math.random() * Math.PI * 2,
    tumbleSpeed: 0.75 + Math.random() * 0.95,
    opacity: density === "subtle" ? 0.38 + depth * 0.3 : 0.5 + depth * 0.38,
    spriteIdx: Math.floor(Math.random() * 4),
  };
}

export const FloatingPetalsCanvas: React.FC<FloatingPetalsCanvasProps> = ({
  active,
  running,
  density = "full",
  className = "",
  testId = "floating-petals-canvas",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldRun = running ?? active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !shouldRun) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const sprites = createPetalSprites();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const configureSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureSize();

    const targetCount =
      density === "subtle"
        ? width < 768
          ? 4
          : 7
        : width < 768
          ? 10
          : 18;
    const petals: Petal[] = Array.from({ length: targetCount }, () =>
      spawnPetal(width, height, true, density)
    );

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (now: number) => {
      if (document.visibilityState === "visible") {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        elapsed += dt;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          const windOffset =
            Math.sin(elapsed * p.windFreq + p.windPhase) * p.windAmp;
          p.x += (p.vxBase + windOffset) * dt;
          p.y += p.vy * dt;
          p.rotation += p.rotSpeed * dt;
          p.tumblePhase += p.tumbleSpeed * dt;

          if (p.y > height + 40 || p.x < -80 || p.x > width + 80) {
            petals[i] = spawnPetal(width, height, false, density);
            continue;
          }

          const flutterScaleX = 0.42 + 0.58 * Math.abs(Math.cos(p.tumblePhase));
          const sprite = sprites[p.spriteIdx];

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(flutterScaleX, 1);
          ctx.globalAlpha = p.opacity;
          ctx.drawImage(sprite, -p.size, -p.size, p.size * 2, p.size * 2);
          ctx.restore();
        }
      }
      lastTime = now;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const onVisibilityChange = () => {
      lastTime = performance.now();
    };

    window.addEventListener("resize", configureSize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener("resize", configureSize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.cancelAnimationFrame(rafId);
    };
  }, [shouldRun, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`effects-canvas effects-canvas--petals ${active ? "effects-canvas--active" : ""} ${className}`}
      data-testid={testId}
      aria-hidden="true"
    />
  );
};
