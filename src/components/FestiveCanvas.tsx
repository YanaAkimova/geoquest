import React, { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

const COLORS = ['#fde047', '#f472b6', '#38bdf8', '#34d399', '#fb923c', '#e0e7ff'];

export const FestiveCanvas: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animId = 0;
    let lastBurst = 0;

    const flakes: Flake[] = [];
    let sparks: Spark[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      flakes.length = 0;
      const count = Math.min(160, Math.floor((width * height) / 9000));
      for (let i = 0; i < count; i++) {
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.8 + Math.random() * 2.2,
          speed: 0.25 + Math.random() * 0.6,
          drift: Math.random() * Math.PI * 2,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const burst = (t: number) => {
      const cx = width * (0.2 + Math.random() * 0.6);
      const cy = height * (0.12 + Math.random() * 0.3);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const n = 46;
      for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2;
        const speed = 1.2 + Math.random() * 1.8;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: Math.random() > 0.3 ? color : COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
      lastBurst = t;
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      ctx.fillStyle = 'rgba(3, 7, 18, 0.35)';
      ctx.fillRect(0, 0, width, height);

      // Snowfall
      for (const f of flakes) {
        f.y += f.speed;
        f.drift += 0.01;
        f.x += Math.sin(f.drift + f.phase) * 0.3;
        if (f.y > height + 4) {
          f.y = -4;
          f.x = Math.random() * width;
        }
        ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fireworks every ~2.4s
      if (now - lastBurst > 2400) {
        burst(now);
      }

      sparks = sparks.filter((s) => s.life > 0.02);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.018;
        s.vx *= 0.985;
        s.life *= 0.975;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.8 * s.life + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(draw);
    };

    ctx.fillStyle = '#030712';
    ctx.fillRect(0, 0, width, height);
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};
