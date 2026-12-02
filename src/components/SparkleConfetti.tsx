import { useEffect, useRef } from "react";

interface SparkleConfettiProps {
  triggerKey: number;
  accentColor: string;
  disabled?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: "diamond" | "dot" | "ribbon";
}

export function SparkleConfetti({
  triggerKey,
  accentColor,
  disabled = false,
}: SparkleConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (disabled || triggerKey === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const palette = ["#f6d78e", "#e4b96c", "#fff3d6", accentColor, "#d99d82"];
    const originX = width * 0.5;
    const originY = height * 0.44;
    const count = 64;

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.4;
      const speed = 2.4 + Math.random() * 5.8;
      return {
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: 3 + Math.random() * 4.5,
        alpha: 0.95,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        color: palette[idx % palette.length],
        shape: idx % 3 === 0 ? "diamond" : idx % 3 === 1 ? "ribbon" : "dot",
      };
    });

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.2);
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      let alive = false;
      for (const p of particles) {
        if (p.alpha <= 0.02) continue;
        alive = true;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.11 * dt;
        p.vx *= 0.985;
        p.rotation += p.vRot * dt;
        p.alpha -= 0.012 * dt;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === "diamond") {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.65, 0);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.65, 0);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === "ribbon") {
          ctx.fillRect(-p.size, -p.size * 0.35, p.size * 2, p.size * 0.7);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (alive) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [triggerKey, accentColor, disabled]);

  return (
    <canvas
      ref={canvasRef}
      className="sparkle-confetti"
      aria-hidden="true"
    />
  );
}
