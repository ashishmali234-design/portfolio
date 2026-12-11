"use client";

import { useEffect, useRef } from "react";

type Particle = {
  u: number;
  v: number;
  phase: number;
  depth: number;
  size: number;
  alpha: number;
  zone: number;
  spread: number;
  x: number;
  y: number;
  influence: number;
  drift: number;
};

type Ripple = { x: number; y: number; age: number };

// Decorative layer only. It never handles or blocks clicks or scrolling.
export default function AshliParticleWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = media.matches;
    let width = 0;
    let height = 0;
    let time = 0;
    let last = 0;
    let frame = 0;
    let visible = false;
    let disposed = false;
    let particles: Particle[] = [];
    let ripples: Ripple[] = [];
    let touchId: number | null = null;
    let tapUntil = 0;

    const pointer = { x: 0, y: 0, sx: 0, sy: 0, strength: 0, target: 0 };

    let seed = 714;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
    const smooth = (n: number) => {
      const t = clamp(n, 0, 1);
      return t * t * (3 - 2 * t);
    };
    const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

    function draw(dt: number, reset = false) {
      if (!width || !height) return;
      time += dt * 0.55;
      const t = time;

      pointer.sx += (pointer.x - pointer.sx) * ease(12, dt);
      pointer.sy += (pointer.y - pointer.sy) * ease(12, dt);
      const targetStrength = Math.max(pointer.target, performance.now() < tapUntil ? 0.9 : 0);
      pointer.strength += (targetStrength - pointer.strength) * ease(6, dt);
      const strength = reduced ? 0 : pointer.strength;
      const radius = width < 640 ? 125 : 185;
      const follow = ease(6.2, dt);

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const { u, v } = p;
        const phase = u * 11.5 - t;
        const ridge =
          Math.sin(phase + v * 2.3) * 0.7 +
          Math.sin(u * 22 + t * 0.55 + v * 3.5) * 0.24 +
          Math.cos(u * 6 - t * 0.7) * 0.3;
        const fold = Math.sin(v * 5.5 + u * 10 - t * 0.8);

        // Blended zones: upper ambient field, centre scattered field, lower wave.
        let bx = u * width + Math.sin(v * 4 + phase) * width * 0.022;
        let by = height * 0.73 + ridge * height * 0.106 + v * height * 0.16 + fold * height * 0.048;

        if (p.zone === 1) {
          const upper =
            Math.sin(u * 9.5 + t * 0.58 + v * 2.1) * 0.68 +
            Math.cos(u * 16 - t * 0.46 + v * 3.1) * 0.3;
          bx = u * width + Math.cos(v * 4 + phase) * width * 0.023;
          by = height * 0.27 + upper * height * 0.103 + v * height * 0.155 + fold * height * 0.034;
        } else if (p.zone === 2) {
          bx = u * width + Math.sin(t * 0.45 + p.phase) * 8;
          by = height * (0.02 + p.spread * 0.96) + Math.cos(t * 0.42 + p.phase) * 10;
        } else if (p.zone === 3) {
          const lower = Math.sin(u * 8.6 - t * 0.52 + v * 2.7) * 0.56 + Math.cos(u * 17 + t * 0.34) * 0.18;
          bx = u * width + Math.sin(v * 3.2 + phase) * width * 0.018;
          by = height * 0.88 + lower * height * 0.05 + v * height * 0.07;
        }

        const dx = pointer.sx - bx;
        const dy = pointer.sy - by;
        const distance = Math.hypot(dx, dy);
        const local = smooth(1 - distance / radius) * strength;

        // Follow the cursor softly; never stick or orbit around it.
        // Near particles trail the cursor slightly, then relax back.
        const attract = p.influence * local;
        const tx = bx + dx * attract;
        const ty = by + dy * (attract * 0.92);

        let nextX = tx;
        let nextY = ty;

        for (const ripple of ripples) {
          const rx = bx - ripple.x;
          const ry = by - ripple.y;
          const dist = Math.hypot(rx, ry);
          const ring = ripple.age * 115;
          const envelope =
            Math.exp(-Math.pow((dist - ring) / 25, 2)) * Math.exp(-ripple.age * 2.1) * (1 - smooth(dist / 185));
          const push = envelope * 18;
          if (dist > 0.01) {
            nextX += (rx / dist) * push;
            nextY += (ry / dist) * push;
          }
        }

        if (reset) {
          p.x = nextX;
          p.y = nextY;
        } else {
          p.x += (nextX - p.x) * follow;
          p.y += (nextY - p.y) * follow;
        }

        const edge = p.zone === 2 ? 0.82 : Math.pow(Math.max(0, 1 - Math.abs(v)), 0.65);
        const side = smooth(Math.abs(u - 0.5) * 2);
        const zoneLight =
          p.zone === 0
            ? 1.18
            : p.zone === 1
              ? 0.58 + side * 0.4
              : p.zone === 3
                ? 0.92
                : 0.46 + side * 0.21;

        const textFade = 1 - 0.26 * (1 - side) * (1 - smooth(Math.abs(by / height - 0.34) / 0.28));
        const shimmer = 0.76 + Math.sin(p.phase + t * 0.8 + u * 9) * 0.24;
        const fade =
          smooth((p.x + 2) / Math.max(18, width * 0.035)) *
          smooth((width - p.x + 2) / Math.max(18, width * 0.035)) *
          smooth((p.y + 2) / 16) *
          smooth((height - p.y + 2) / 16);

        const alpha = Math.min(
          0.98,
          (p.alpha * edge * shimmer * (0.64 + 0.36 * Math.abs(fold)) * zoneLight * textFade + local * 0.08) * fade,
        );
        if (alpha < 0.02) continue;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.depth > 0.82 ? "#F2D9A1" : "#D4AF6A";
        const size = p.size * (0.8 + p.depth * 0.48);
        ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      }

      ctx.globalAlpha = 1;
      for (const r of ripples) r.age += dt;
      ripples = ripples.filter((r) => r.age < 1.35);
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seed = 714;
      const count = width < 640 ? 2600 : 4700;
      particles = Array.from({ length: count }, (_, i) => {
        const zone = i < count * 0.42 ? 0 : i < count * 0.68 ? 1 : i < count * 0.9 ? 2 : 3;
        return {
          u: random(),
          v: random() * 2 - 1,
          phase: random() * Math.PI * 2,
          depth: random(),
          size: 0.72 + random() * 0.92,
          alpha: 0.26 + random() * 0.68,
          zone,
          spread: random(),
          x: 0,
          y: 0,
          influence:
            zone === 0
              ? 0.14 + random() * 0.07
              : zone === 1
                ? 0.1 + random() * 0.05
                : zone === 2
                  ? 0.09 + random() * 0.04
                  : 0.12 + random() * 0.04,
          drift: 0.85 + random() * 0.3,
        };
      });

      draw(0, true);
    }

    function loop(now: number) {
      frame = 0;
      if (disposed || reduced || !visible || document.hidden) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      draw(dt);
      frame = requestAnimationFrame(loop);
    }

    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    }

    function start() {
      if (!frame && !disposed && !reduced && visible && !document.hidden) {
        last = 0;
        frame = requestAnimationFrame(loop);
      }
    }

    function locate(e: PointerEvent) {
      const rect = section.getBoundingClientRect();
      const x = clamp(e.clientX - rect.left, 0, width);
      const y = clamp(e.clientY - rect.top, 0, height);
      if (pointer.strength < 0.01) {
        pointer.sx = x;
        pointer.sy = y;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.target = 1;
    }

    function isControl(e: PointerEvent) {
      return (
        e.target instanceof Element &&
        Boolean(e.target.closest("button,input,textarea,a,select,[role=button],#ashli-dock-slot"))
      );
    }

    function move(e: PointerEvent) {
      if (reduced || (e.pointerType === "touch" && touchId !== e.pointerId)) return;
      if (isControl(e)) {
        pointer.target = 0;
        return;
      }
      locate(e);
    }

    function down(e: PointerEvent) {
      if (reduced || !e.isPrimary || isControl(e)) return;
      if (e.pointerType === "touch" || e.pointerType === "pen") touchId = e.pointerId;
      locate(e);
      if (e.pointerType === "touch") tapUntil = performance.now() + 420;
      ripples.push({ x: pointer.x, y: pointer.y, age: 0 });
      if (ripples.length > 3) ripples.shift();
    }

    function release(e: PointerEvent) {
      if (e.pointerId === touchId) {
        touchId = null;
        pointer.target = 0;
      }
    }

    function cancel(e: PointerEvent) {
      release(e);
      tapUntil = 0;
    }

    function leave() {
      touchId = null;
      pointer.target = 0;
      tapUntil = 0;
    }

    function visibility() {
      if (document.hidden) {
        leave();
        stop();
      } else {
        start();
      }
    }

    function motionChange() {
      reduced = media.matches;
      if (reduced) {
        leave();
        pointer.strength = 0;
        ripples = [];
        stop();
        draw(0, true);
      } else {
        start();
      }
    }

    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerdown", down, { passive: true });
    section.addEventListener("pointerleave", leave, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointercancel", cancel, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    media.addEventListener("change", motionChange);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else {
        leave();
        stop();
      }
    });
    intersectionObserver.observe(section);

    resize();

    return () => {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerdown", down);
      section.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", cancel);
      document.removeEventListener("visibilitychange", visibility);
      media.removeEventListener("change", motionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        pointerEvents: "none",
      }}
    />
  );
}
