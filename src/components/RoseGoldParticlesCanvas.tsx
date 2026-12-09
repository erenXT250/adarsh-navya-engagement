import React, { useEffect, useRef } from "react";
import type { EffectDensity } from "./FloatingPetalsCanvas";

interface RoseGoldParticlesCanvasProps {
  active: boolean;
  running?: boolean;
  density?: EffectDensity;
  className?: string;
  testId?: string;
}

type ParticleKind = "roseGlow" | "champagneDust" | "sparkle";

interface Particle {
  x: number;
  y: number;
  radius: number;
  kind: ParticleKind;
  vx: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  baseAlpha: number;
  pulseFreq: number;
  pulsePhase: number;
  sparkleInterval: number;
  sparklePhase: number;
}

function createParticle(
  width: number,
  height: number,
  density: EffectDensity
): Particle {
  const roll = Math.random();
  const kind: ParticleKind =
    roll < 0.16 ? "sparkle" : roll < 0.58 ? "roseGlow" : "champagneDust";

  // Slow 9-18 second drift cycles
  const driftDuration = 9 + Math.random() * 9;
  const speedScale = 110 / driftDuration;
  const alphaBoost = density === "subtle" ? 0.85 : 1;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius:
      kind === "roseGlow"
        ? 2.2 + Math.random() * 3.4
        : kind === "sparkle"
          ? 2.8 + Math.random() * 2.6
          : 1.0 + Math.random() * 1.6,
    kind,
    vx: (Math.random() - 0.5) * speedScale * 0.4,
    vy: -(0.3 + Math.random() * 0.55) * speedScale * 0.45,
    swayAmp: 3.5 + Math.random() * 7.5,
    swayFreq: 0.28 + Math.random() * 0.36,
    swayPhase: Math.random() * Math.PI * 2,
    baseAlpha:
      (kind === "roseGlow"
        ? 0.24 + Math.random() * 0.28
        : kind === "sparkle"
          ? 0.58 + Math.random() * 0.26
          : 0.3 + Math.random() * 0.32) * alphaBoost,
    pulseFreq: (Math.PI * 2) / (8 + Math.random() * 7),
    pulsePhase: Math.random() * Math.PI * 2,
    sparkleInterval: 5.5 + Math.random() * 6.5,
    sparklePhase: Math.random() * 12,
  };
}

function drawFourPointSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;

  const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 2.4);
  halo.addColorStop(0, "rgba(232, 185, 168, 0.72)");
  halo.addColorStop(0.5, "rgba(201, 143, 124, 0.22)");
  halo.addColorStop(1, "rgba(201, 143, 124, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f4dfd6";
  ctx.beginPath();
  const inner = radius * 0.22;
  ctx.moveTo(0, -radius * 1.6);
  ctx.quadraticCurveTo(inner, -inner, radius * 1.6, 0);
  ctx.quadraticCurveTo(inner, inner, 0, radius * 1.6);
  ctx.quadraticCurveTo(-inner, inner, -radius * 1.6, 0);
  ctx.quadraticCurveTo(-inner, -inner, 0, -radius * 1.6);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export const RoseGoldParticlesCanvas: React.FC<
  RoseGoldParticlesCanvasProps
> = ({
  active,
  running,
  density = "full",
  className = "",
  testId = "rosegold-particles-canvas",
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

    const count =
      density === "subtle"
        ? width < 768
          ? 9
          : 16
        : width < 768
          ? 18
          : 34;
    const particles: Particle[] = Array.from({ length: count }, () =>
      createParticle(width, height, density)
    );

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (now: number) => {
      if (document.visibilityState === "visible") {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        elapsed += dt;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const sway =
            Math.sin(elapsed * pt.swayFreq + pt.swayPhase) * pt.swayAmp;

          pt.x += (pt.vx + sway * 0.22) * dt;
          pt.y += pt.vy * dt;

          if (pt.y < -20) pt.y = height + 20;
          if (pt.y > height + 20) pt.y = -20;
          if (pt.x < -20) pt.x = width + 20;
          if (pt.x > width + 20) pt.x = -20;

          if (pt.kind === "sparkle") {
            const cycle =
              ((elapsed + pt.sparklePhase) % pt.sparkleInterval) /
              pt.sparkleInterval;
            const twinkle =
              cycle < 0.35 ? Math.sin((cycle / 0.35) * Math.PI) ** 2 : 0;
            if (twinkle > 0.02) {
              drawFourPointSparkle(
                ctx,
                pt.x,
                pt.y,
                pt.radius * (0.7 + twinkle * 0.45),
                pt.baseAlpha * twinkle
              );
            }
          } else if (pt.kind === "roseGlow") {
            const pulse =
              0.55 + 0.45 * Math.sin(elapsed * pt.pulseFreq + pt.pulsePhase);
            const alpha = pt.baseAlpha * pulse;
            const g = ctx.createRadialGradient(
              pt.x,
              pt.y,
              0,
              pt.x,
              pt.y,
              pt.radius * 2.5
            );
            g.addColorStop(
              0,
              `rgba(255, 246, 240, ${Math.min(1, alpha * 1.35)})`
            );
            g.addColorStop(0.28, `rgba(212, 152, 131, ${alpha * 1.15})`);
            g.addColorStop(0.65, `rgba(201, 143, 124, ${alpha * 0.45})`);
            g.addColorStop(1, "rgba(201, 143, 124, 0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.radius * 2.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const pulse =
              0.45 + 0.55 * Math.sin(elapsed * pt.pulseFreq + pt.pulsePhase);
            ctx.fillStyle = `rgba(229, 194, 178, ${pt.baseAlpha * pulse})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
            ctx.fill();
          }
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
      className={`effects-canvas effects-canvas--particles ${active ? "effects-canvas--active" : ""} ${className}`}
      data-testid={testId}
      aria-hidden="true"
    />
  );
};
