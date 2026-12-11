"use client";

import { useEffect, useRef } from "react";

type Particle = {
  u: number; v: number; phase: number; depth: number;
  size: number; alpha: number; orbit: number; repel: boolean;
  zone: number; spread: number;
  x: number; y: number;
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
    let width = 0, height = 0, time = 0, last = 0, frame = 0;
    let visible = false, disposed = false;
    let particles: Particle[] = [], ripples: Ripple[] = [];
    let touchId: number | null = null;
    let tapUntil = 0;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0, strength: 0, target: 0 };
    let seed = 714;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
    const smooth = (n: number) => { const t = clamp(n, 0, 1); return t * t * (3 - 2 * t); };
    const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

    function draw(dt: number, reset = false) {
      if (!width || !height) return;
      time += dt * 0.55;
      const t = time;
      pointer.sx += (pointer.x - pointer.sx) * ease(14, dt);
      pointer.sy += (pointer.y - pointer.sy) * ease(14, dt);
      const targetStrength = Math.max(pointer.target, performance.now() < tapUntil ? 0.9 : 0);
      pointer.strength += (targetStrength - pointer.strength) * ease(7, dt);
      const strength = reduced ? 0 : pointer.strength;
      const radius = width < 640 ? 105 : 160;
      const follow = ease(7, dt);
      ctx!.clearRect(0, 0, width, height);
      for (const p of particles) {
        const { u, v } = p;
        const phase = u * 11.5 - t;
        const ridge = Math.sin(phase + v * 2.3) * 0.7
          + Math.sin(u * 22 + t * 0.55 + v * 3.5) * 0.24
          + Math.cos(u * 6 - t * 0.7) * 0.3;
        const fold = Math.sin(v * 5.5 + u * 10 - t * 0.8);
        // Overlapping, feathered zones: a primary lower wave, a lighter
        // upper wave, and fine ambient particles throughout the section.
        // No separate containers or hard horizontal boundaries.
        let bx = u * width + Math.sin(v * 4 + phase) * width * 0.022;
        let by = height * 0.72 + ridge * height * 0.105
          + v * height * 0.135 + fold * height * 0.045;
        if (p.zone === 1) {
          const upper = Math.sin(u * 9.5 + t * 0.58 + v * 2.1) * 0.68
            + Math.cos(u * 16 - t * 0.46 + v * 3.1) * 0.3;
          bx = u * width + Math.cos(v * 4 + phase) * width * 0.025;
          by = height * 0.30 + upper * height * 0.10
            + v * height * 0.145 + fold * height * 0.035;
        } else if (p.zone === 2) {
          bx = u * width + Math.sin(t * 0.45 + p.phase) * 8;
          by = height * (0.06 + p.spread * 0.88)
            + Math.cos(t * 0.40 + p.phase) * 10;
        }
        const dx = pointer.sx - bx, dy = pointer.sy - by;
        const distance = Math.hypot(dx, dy);
        const local = smooth(1 - distance / radius) * strength;
        let tx = bx, ty = by;
        // A soft pull for most particles, and a little dispersion for others.
        const pull = p.repel ? -0.22 : 0.66;
        tx += dx * local * pull;
        ty += dy * local * pull;

        // A sparse subset floats around the pointer, then rejoins the wave.
        // Spatial weighting prevents the entire wave from following the cursor.
        let orbitBlend = 0;
        if (p.orbit && strength > 0.001) {
          const proximity = Math.exp(-distance * distance / (radius * radius * 2.4));
          orbitBlend = strength * (p.orbit === 2 ? 1 : 0.16 + proximity * 0.76);
          const angle = p.phase + t * (0.65 + p.depth * 0.65);
          const r = 12 + p.depth * (width < 640 ? 34 : 48);
          const ox = pointer.sx + Math.cos(angle) * r;
          const oy = pointer.sy + Math.sin(angle) * r * 0.8;
          tx += (ox - tx) * orbitBlend;
          ty += (oy - ty) * orbitBlend;
        }
        // A tap causes a small local disturbance, not an extra UI element.
        for (const ripple of ripples) {
          const rx = bx - ripple.x, ry = by - ripple.y;
          const dist = Math.hypot(rx, ry);
          const ring = ripple.age * 115;
          const envelope = Math.exp(-Math.pow((dist - ring) / 25, 2))
            * Math.exp(-ripple.age * 2.3) * (1 - smooth(dist / 175));
          const push = envelope * 17;
          if (dist > 0.01) { tx += rx / dist * push; ty += ry / dist * push; }
        }
        if (reset) { p.x = tx; p.y = ty; }
        else { p.x += (tx - p.x) * follow; p.y += (ty - p.y) * follow; }
        const edge = p.zone === 2 ? 0.72 : Math.pow(Math.max(0, 1 - Math.abs(v)), 0.65);
        // Keep the headline and description readable. The lower wave is
        // intentionally more luminous around the original golden search bar.
        const side = smooth(Math.abs(u - 0.5) * 2);
        const zoneLight = p.zone === 0 ? 1.14 : p.zone === 1
          ? 0.55 + side * 0.48 : 0.45 + side * 0.30;
        const textFade = 1 - 0.32 * (1 - side)
          * (1 - smooth(Math.abs(by / height - 0.34) / 0.27));
        const shimmer = 0.72 + Math.sin(p.phase + t * 0.8 + u * 9) * 0.28;
        const fade = smooth(p.x / Math.max(24, width * 0.07))
          * smooth((width - p.x) / Math.max(24, width * 0.07))
          * smooth(p.y / 35) * smooth((height - p.y) / 55);
        const alpha = Math.min(0.9, (p.alpha * edge * shimmer * (0.6 + 0.4 * Math.abs(fold))
          * zoneLight * textFade + local * 0.18 + orbitBlend * 0.13) * fade);
        if (alpha < 0.025) continue;
        ctx!.globalAlpha = alpha;
        ctx!.fillStyle = p.depth > 0.83 ? "#F2D9A1" : "#C9A668";
        const size = p.size * (0.75 + p.depth * 0.5);
        ctx!.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx!.globalAlpha = 1;
      for (const r of ripples) r.age += dt;
      ripples = ripples.filter(r => r.age < 1.35);
    }

    function resize() {
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed = 714;
      const count = width < 640 ? 2300 : 4200;
      const orbitCount = width < 640 ? 24 : 42;
      particles = Array.from({ length: count }, (_, i) => ({
        u: random(), v: random() * 2 - 1, phase: random() * Math.PI * 2,
        depth: random(), size: 0.78 + random() * 0.92, alpha: 0.26 + random() * 0.66,
        orbit: i < (width < 640 ? 14 : 20) ? 2 : i < orbitCount ? 1 : 0,
        repel: random() < 0.2,
        zone: i < count * 0.52 ? 0 : i < count * 0.82 ? 1 : 2,
        spread: random(), x: 0, y: 0,
      }));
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
      frame = 0; last = 0;
    }
    function start() {
      if (!frame && !disposed && !reduced && visible && !document.hidden) {
        last = 0;
        frame = requestAnimationFrame(loop);
      }
    }
    function locate(e: PointerEvent) {
      const rect = section!.getBoundingClientRect();
      const x = clamp(e.clientX - rect.left, 0, width);
      const y = clamp(e.clientY - rect.top, 0, height);
      if (pointer.strength < 0.01) { pointer.sx = x; pointer.sy = y; }
      pointer.x = x; pointer.y = y; pointer.target = 1;
    }
    function isControl(e: PointerEvent) {
      return e.target instanceof Element && Boolean(e.target.closest("button,input,textarea,a,select,[role=button],#ashli-dock-slot"));
    }
    function move(e: PointerEvent) {
      if (reduced || (e.pointerType === "touch" && touchId !== e.pointerId)) return;
      if (isControl(e)) { pointer.target = 0; return; }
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
      if (e.pointerId === touchId) { touchId = null; pointer.target = 0; }
    }
    function cancel(e: PointerEvent) { release(e); tapUntil = 0; }
    function leave() { touchId = null; pointer.target = 0; tapUntil = 0; }
    function visibility() {
      if (document.hidden) { leave(); stop(); } else start();
    }
    function motionChange() {
      reduced = media.matches;
      if (reduced) { leave(); pointer.strength = 0; ripples = []; stop(); draw(0, true); }
      else start();
    }

    // No preventDefault, pointer capture, or changes to touch-action.
    // Native touch scrolling and every existing interactive control stay intact.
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
      if (visible) start(); else { leave(); stop(); }
    });
    intersectionObserver.observe(section);
    resize();
    return () => {
      disposed = true; stop(); resizeObserver.disconnect(); intersectionObserver.disconnect();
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
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: -1, pointerEvents: "none" }}
    />
  );
}
