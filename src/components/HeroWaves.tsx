"use client";

import { useEffect, useRef } from "react";

/*
  Animated hero background: a field of dots laid out on a gently rolling 3D
  surface that recedes to a horizon. Dots are plum; the highest crests catch
  gold. Palette only: navy #020c4f (set in CSS), plum #b31d7c, gold #c7a052.

  - Draws on a <canvas>; pauses when off screen or when the tab is hidden.
  - Drifts slightly with the pointer on devices that have one.
  - With reduced motion, draws a single still frame.
*/

const PLUM_CSS = "#b31d7c";
const GOLD_CSS = "#c7a052";

type Layout = {
  cols: number;
  rows: number;
  spanX: number; // half-width of the field in world units
  near: number; // nearest row distance
  far: number; // furthest row distance
  centerX: number; // where the field is centred horizontally (fraction of width)
  horizon: number; // horizon line (fraction of height)
  camHeight: number;
  dot: number; // base dot radius in px at distance 1
};

const DESKTOP: Layout = { cols: 92, rows: 40, spanX: 4.6, near: 1.5, far: 10, centerX: 0.64, horizon: 0.3, camHeight: 0.78, dot: 4.4 };
const MOBILE: Layout = { cols: 48, rows: 30, spanX: 2.8, near: 1.4, far: 9, centerX: 0.5, horizon: 0.58, camHeight: 0.72, dot: 3.6 };

// Height of the surface at (x, z) and time t: two slow swells plus a ripple.
function surface(x: number, z: number, t: number) {
  return (
    0.36 * Math.sin(x * 0.8 + t * 0.5) * Math.cos(z * 0.5 - t * 0.32) +
    0.18 * Math.sin((x * 0.7 + z) * 1.2 - t * 0.75) +
    0.06 * Math.sin(x * 2.4 + z * 1.8 + t * 1.1)
  );
}

export function HeroWaves({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let width = 0;
    let height = 0;
    let layout = DESKTOP;
    let frame = 0;
    let visible = true;
    let last = 0;
    let time = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout = width < 760 ? MOBILE : DESKTOP;
    };

    const draw = (t: number) => {
      const L = layout;
      ctx.clearRect(0, 0, width, height);
      const focal = Math.min(width, height * 1.6) * 0.62;
      const cx = width * L.centerX + pointer.x * 30;
      const horizon = height * L.horizon + pointer.y * 14;
      const camX = pointer.x * 0.35;

      ctx.globalAlpha = 1;
      // Far rows first so nearer dots draw on top.
      for (let r = L.rows - 1; r >= 0; r -= 1) {
        const v = r / (L.rows - 1);
        // Rows are spaced closer near the camera, wider toward the horizon.
        const z = L.near + (L.far - L.near) * v ** 1.35;
        const depthFade = 1 - v ** 1.2; // fade toward the horizon
        for (let c = 0; c < L.cols; c += 1) {
          const u = c / (L.cols - 1);
          const x = (u - 0.5) * 2 * L.spanX + camX;
          const y = surface(x, z, t);
          const sx = cx + (x / z) * focal;
          if (sx < -10 || sx > width + 10) continue;
          const sy = horizon + ((L.camHeight - y) / z) * focal;
          if (sy < -10 || sy > height + 10) continue;

          const crest = Math.max(0, Math.min(1, (y + 0.3) / 0.8)); // 0 in troughs, 1 on peaks
          // Soft edges at the left and right ends of the field.
          const edge = Math.min(1, Math.min(u, 1 - u) * 6);
          const alpha = (0.28 + 0.72 * crest) * depthFade * edge;
          if (alpha < 0.02) continue;
          const radius = Math.max(0.5, (L.dot / z) * (0.7 + 0.8 * crest));

          // The highest crests turn gold.
          ctx.fillStyle = crest > 0.84 ? GOLD_CSS : PLUM_CSS;
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      time += dt / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      draw(time);
      frame = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || frame) return;
      last = 0;
      frame = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointer = (event: PointerEvent) => {
      pointer.tx = event.clientX / window.innerWidth - 0.5;
      pointer.ty = event.clientY / window.innerHeight - 0.5;
    };

    const onResize = () => {
      resize();
      if (reduced) draw(2);
    };

    resize();
    draw(2);

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    if (finePointer && !reduced) window.addEventListener("pointermove", onPointer, { passive: true });
    start();

    return () => {
      stop();
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas aria-hidden="true" className={className} ref={canvasRef} />;
}
