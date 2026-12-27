import { useEffect, useRef, type RefObject } from 'react';
import profilePhoto from '../assets/profile.jpg';

interface Tile {
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  relTargetX: number;
  relTargetY: number;
  color: string;
  size: number;
  delay: number;
  duration: number;
}

const ACCENT_PALETTE = ['#e5c687', '#60a5fa', '#34d399', '#fbbf24', '#c084fc'];

interface CornerMosaicCanvasProps {
  stageRef: RefObject<HTMLElement | null>;
  targetRef: RefObject<HTMLButtonElement | null>;
  replayTick: number;
  onPhotoReveal: () => void;
}

/**
 * Full-hero canvas that streams portrait mosaic tiles slowly from the four
 * outer corners into the centered circular portrait, then clears cleanly once
 * the bright headshot has emerged.
 */
export function CornerMosaicCanvas({
  stageRef,
  targetRef,
  replayTick,
  onPhotoReveal,
}: CornerMosaicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const target = targetRef.current;
    const canvas = canvasRef.current;
    if (!stage || !target || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onPhotoReveal();
      return;
    }

    let width = stage.clientWidth;
    let height = stage.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const getCenter = () => {
      const sRect = stage.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      return {
        cx: tRect.left - sRect.left + tRect.width / 2,
        cy: tRect.top - sRect.top + tRect.height / 2,
        radius: Math.max(64, tRect.width / 2 - 4),
      };
    };

    const resizeCanvas = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    let rafId = 0;
    let cancelled = false;

    window.addEventListener('resize', resizeCanvas);

    const img = new Image();
    img.src = profilePhoto;

    img.onload = () => {
      if (cancelled) return;

      const { cx, cy, radius } = getCenter();

      // Sample real colors from Ajay's portrait onto a 32x32 circular grid
      const grid = 32;
      const sampleCanvas = document.createElement('canvas');
      sampleCanvas.width = grid;
      sampleCanvas.height = grid;
      const sctx = sampleCanvas.getContext('2d');
      if (!sctx) return;

      const aspect = img.width / Math.max(1, img.height);
      const drawW = aspect >= 1 ? grid * aspect : grid;
      const drawH = aspect >= 1 ? grid : grid / aspect;
      const offsetX = (grid - drawW) * 0.5;
      const offsetY = (grid - drawH) * 0.18;
      sctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      const pixels = sctx.getImageData(0, 0, grid, grid).data;
      const tiles: Tile[] = [];
      const cell = (radius * 2) / grid;

      const corners = [
        { x: 24, y: 24 },
        { x: width - 24, y: 24 },
        { x: 24, y: height - 24 },
        { x: width - 24, y: height - 24 },
      ];

      for (let gy = 0; gy < grid; gy++) {
        for (let gx = 0; gx < grid; gx++) {
          const relTargetX = -radius + (gx + 0.5) * cell;
          const relTargetY = -radius + (gy + 0.5) * cell;
          const dist = Math.hypot(relTargetX, relTargetY);

          if (dist > radius + 1) continue;

          const pIdx = (gy * grid + gx) * 4;
          const r = pixels[pIdx];
          const g = pixels[pIdx + 1];
          const b = pixels[pIdx + 2];

          const luminance = (r + g + b) / 3;
          const isEdge = dist > radius - 12;
          const useAccent =
            (isEdge && (gx + gy) % 3 === 0) || (luminance < 45 && (gx * gy) % 5 === 0);
          const color = useAccent
            ? ACCENT_PALETTE[(gx + gy) % ACCENT_PALETTE.length]
            : `rgb(${Math.min(255, r + 18)}, ${Math.min(255, g + 18)}, ${Math.min(255, b + 18)})`;

          const isRight = relTargetX >= 0;
          const isBottom = relTargetY >= 0;
          const cornerIdx = (isBottom ? 2 : 0) + (isRight ? 1 : 0);
          const corner = corners[cornerIdx];

          const startX = corner.x + (Math.random() - 0.5) * (width * 0.28);
          const startY = corner.y + (Math.random() - 0.5) * (height * 0.24);

          const midX = (startX + cx + relTargetX) * 0.5;
          const midY = (startY + cy + relTargetY) * 0.5;
          const perpSign = (gx + gy) % 2 === 0 ? 1 : -1;
          const arcOffset = 45 + Math.random() * 90;

          tiles.push({
            startX,
            startY,
            ctrlX: midX + perpSign * arcOffset * (isBottom ? -0.6 : 0.6),
            ctrlY: midY - arcOffset * 0.45,
            relTargetX,
            relTargetY,
            color,
            size: Math.max(3.5, cell * 0.86),
            delay: (dist / radius) * 0.55 + Math.random() * 0.55,
            duration: 2.35 + Math.random() * 0.45,
          });
        }
      }

      const start = performance.now();
      let revealed = false;

      const render = (now: number) => {
        if (cancelled) return;

        const elapsed = (now - start) / 1000;
        const center = getCenter();

        if (!revealed && elapsed >= 2.35) {
          revealed = true;
          onPhotoReveal();
        }

        ctx.clearRect(0, 0, width, height);

        // Stop cleanly once all tiles have converged and faded out
        if (elapsed >= 3.45) {
          return;
        }

        rafId = window.requestAnimationFrame(render);
        if (document.hidden) return;

        const fadeOut = Math.max(0, Math.min(1, (elapsed - 2.45) / 0.85));

        for (let i = 0; i < tiles.length; i++) {
          const t = tiles[i];
          const progress = Math.max(0, Math.min(1, (elapsed - t.delay) / t.duration));
          const ease = 1 - Math.pow(1 - progress, 4);

          const targetX = center.cx + t.relTargetX;
          const targetY = center.cy + t.relTargetY;

          const inv = 1 - ease;
          const x = inv * inv * t.startX + 2 * inv * ease * t.ctrlX + ease * ease * targetX;
          const y = inv * inv * t.startY + 2 * inv * ease * t.ctrlY + ease * ease * targetY;

          const alpha = (1 - fadeOut) * (0.15 + 0.85 * ease);
          if (alpha <= 0.01) continue;

          ctx.globalAlpha = alpha;
          ctx.fillStyle = t.color;
          ctx.fillRect(x - t.size / 2, y - t.size / 2, t.size, t.size);
        }
      };

      rafId = window.requestAnimationFrame(render);
    };

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [stageRef, targetRef, replayTick, onPhotoReveal]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
}
