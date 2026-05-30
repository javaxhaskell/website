"use client";

import { useEffect, useRef } from "react";
import { CURSOR_IMG, CURSOR_SIZE, getCursorImageSrc } from "@/lib/cursor";

const TRAIL_HISTORY = 22;
const TRAIL_SEGMENTS = 12;
const MOVE_SAMPLE = 2;
const IDLE_MS = 70;

function isInteractiveTarget(target: Element | null): boolean {
  if (!target) return false;
  return !!target.closest(
    'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"]), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), label',
  );
}

const TRAIL_MIN_WIDTH = CURSOR_SIZE * 0.1;
const TRAIL_MAX_WIDTH = CURSOR_SIZE * 0.42;
const TRAIL_MIN_RADIUS = CURSOR_SIZE * 0.12;
const TRAIL_MAX_RADIUS = CURSOR_SIZE * 0.5;

export function CursorOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const history = useRef<{ x: number; y: number }[]>([]);
  const visible = useRef(false);
  const lastMoveTime = useRef(0);
  const trailStrength = useRef(0);
  const hoveringInteractive = useRef(false);
  const raf = useRef(0);
  const sizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    if (imgRef.current) imgRef.current.src = getCursorImageSrc();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sizeRef.current = { w: window.innerWidth, h: window.innerHeight };
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const samplePoint = (x: number, y: number) => {
      const last = history.current[history.current.length - 1];
      if (!last || Math.hypot(x - last.x, y - last.y) >= MOVE_SAMPLE) {
        history.current.push({ x, y });
        if (history.current.length > TRAIL_HISTORY) {
          history.current.shift();
        }
      }
    };

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      visible.current = true;
      lastMoveTime.current = performance.now();
      samplePoint(e.clientX, e.clientY);
      hoveringInteractive.current = isInteractiveTarget(document.elementFromPoint(e.clientX, e.clientY));
    };

    const onLeave = () => {
      visible.current = false;
      history.current = [];
      trailStrength.current = 0;
    };

    const onEnter = () => {
      visible.current = true;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    const drawTrail = (points: { x: number; y: number }[], strength: number) => {
      if (points.length < 2 || strength <= 0.02) return;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 1; i < points.length; i++) {
        const t = i / (points.length - 1);
        const alpha = t * 0.62 * strength;
        const width = TRAIL_MIN_WIDTH + t * (TRAIL_MAX_WIDTH - TRAIL_MIN_WIDTH);

        ctx.beginPath();
        ctx.moveTo(points[i - 1].x, points[i - 1].y);
        ctx.lineTo(points[i].x, points[i].y);
        ctx.strokeStyle = `rgba(110, 170, 255, ${alpha * 0.85})`;
        ctx.lineWidth = width;
        ctx.stroke();
      }

      // Blobs along the tail only. Head glow comes from the cursor element when idle/moving.
      for (let i = 0; i < TRAIL_SEGMENTS - 1; i++) {
        const t = (i + 1) / TRAIL_SEGMENTS;
        const idx = Math.min(points.length - 2, Math.floor(t * (points.length - 2)));
        const p = points[idx];
        const radius = TRAIL_MIN_RADIUS + t * (TRAIL_MAX_RADIUS - TRAIL_MIN_RADIUS);
        const alpha = t * 0.45 * strength;

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        gradient.addColorStop(0, `rgba(140, 190, 255, ${alpha})`);
        gradient.addColorStop(0.45, `rgba(80, 140, 255, ${alpha * 0.45})`);
        gradient.addColorStop(1, "rgba(40, 80, 200, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const animate = () => {
      const { x, y } = target.current;
      const opacity = visible.current ? 1 : 0;
      const moving = performance.now() - lastMoveTime.current < IDLE_MS;

      if (moving) {
        trailStrength.current = Math.min(1, trailStrength.current + 0.18);
      } else {
        trailStrength.current = Math.max(0, trailStrength.current - 0.12);
        if (history.current.length > 0) {
          history.current.shift();
        }
      }

      ctx.clearRect(0, 0, sizeRef.current.w, sizeRef.current.h);

      if (opacity > 0 && moving && trailStrength.current > 0.02 && history.current.length >= 2) {
        const points = [...history.current];
        const last = points[points.length - 1];
        if (!last || last.x !== x || last.y !== y) {
          points.push({ x, y });
        }
        drawTrail(points, trailStrength.current);
      }

      if (pointerRef.current) {
        pointerRef.current.style.opacity = String(opacity);
        pointerRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        pointerRef.current.dataset.moving = moving ? "true" : "false";
        pointerRef.current.dataset.hover = hoveringInteractive.current ? "true" : "false";
      }

      raf.current = requestAnimationFrame(animate);
    };

    raf.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="cursor-overlay" aria-hidden="true">
      <canvas ref={canvasRef} className="cursor-trail__canvas" />
      <div ref={pointerRef} className="cursor-trail__pointer" data-moving="false" data-hover="false">
        <span className="cursor-trail__idle-glow" aria-hidden="true" />
        <img
          ref={imgRef}
          src={CURSOR_IMG}
          alt=""
          draggable={false}
          width={CURSOR_SIZE}
          height={CURSOR_SIZE}
        />
      </div>
    </div>
  );
}
