"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import styles from "./AshliSearchBar.module.css";
import Typewriter from "./Typewriter";

export const ASHLI_REVEAL_SCROLL_Y = 2700;

// Shared lock: chat and menu cannot accidentally unlock one another.
let pageLocks = 0;
let restorePage: (() => void) | null = null;
export function usePortfolioScrollLock(active: boolean) {
  useLayoutEffect(() => {
    if (!active) return;
    const html = document.documentElement;
    const body = document.body;
    if (pageLocks++ === 0) {
      const old = { htmlOverflow: html.style.overflow, htmlOverscroll: html.style.overscrollBehavior, bodyOverflow: body.style.overflow, bodyPadding: body.style.paddingRight };
      const gap = Math.max(0, window.innerWidth - html.clientWidth);
      if (gap) body.style.paddingRight = `${parseFloat(getComputedStyle(body).paddingRight || "0") + gap}px`;
      html.style.overflow = "hidden";
      html.style.overscrollBehavior = "none";
      body.style.overflow = "hidden";
      restorePage = () => {
        html.style.overflow = old.htmlOverflow;
        html.style.overscrollBehavior = old.htmlOverscroll;
        body.style.overflow = old.bodyOverflow;
        body.style.paddingRight = old.bodyPadding;
      };
    }
    return () => { if (--pageLocks === 0) { restorePage?.(); restorePage = null; } };
  }, [active]);
}

const QUESTIONS = [
  "Ask me anything about Ashish...",
  "What does Ashish do?",
  "What skills does Ashish have?",
  "What has Ashish worked on?",
  "Why should we hire Ashish?",
];

function GoldStars({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="2" y1="2" x2="29" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff0cb" />
          <stop offset=".52" stopColor="#dfbf7a" />
          <stop offset="1" stopColor="#b48c4a" />
        </linearGradient>
      </defs>
      <path d="M13 2Q14 11 25 14Q14 15 13 26Q12 15 1 14Q12 11 13 2Z" fill={`url(#${id})`} />
      <path d="M25 0Q26 5 31 6Q26 7 25 12Q24 7 19 6Q24 5 25 0Z" fill="#fff0cb" />
      <path d="M27 20Q28 24 32 25Q28 26 27 30Q26 26 22 25Q26 24 27 20Z" fill="#b48c4a" />
    </svg>
  );
}

export function AshliDockSection() {
  const reduce = useReducedMotion();
  const hidden = { opacity: 0, y: 22, filter: "blur(9px)" };
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <section id="ashli-intelligence" className={styles.section} aria-labelledby="ashli-intelligence-title">
      <motion.div className={styles.sectionCopy} initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ amount: 0.3 }} variants={{ hidden: {}, shown: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }}>
        <motion.div className={styles.eyebrow} variants={{ hidden, shown }} transition={{ duration: reduce ? 0 : 0.65 }}>✧ INTRODUCING ASHLI AI</motion.div>
        <motion.h2 id="ashli-intelligence-title" className={styles.heading} variants={{ hidden, shown }} transition={{ duration: reduce ? 0 : 0.85 }}><Typewriter segments={[{ text: "Curiosity meets\n" }, { text: "Intelligence.", className: styles.goldTitle }]} delay={100} speed={35} /></motion.h2>
        <motion.p className={styles.description} variants={{ hidden, shown }} transition={{ duration: reduce ? 0 : 0.65 }}>A more personal way to explore Ashish&apos;s portfolio.</motion.p>
      </motion.div>
      <div id="ashli-dock-slot" className={styles.dockSlot} />
      <motion.p className={styles.credit} initial={reduce ? false : hidden} whileInView={shown} viewport={{ amount: 0.4 }} transition={{ duration: reduce ? 0 : 0.65 }}>POWERED BY ASHLI AI</motion.p>
    </section>
  );
}

interface Props {
  input: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  onOpen: () => void;
  isOpen: boolean;
  isLoading: boolean;
  onReadyChange?: (ready: boolean) => void;
  children: ReactNode;
}
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const ease = [0.22, 1, 0.36, 1] as const;
const MORPH_SECONDS = 0.72;

// The same portal host moves into the actual footer slot. While docked,
// browser layout (not a scroll animation) moves it with the page.
export default function AshliSearchBar({ input, onInputChange, onSend, onOpen, isOpen, isLoading, onReadyChange, children }: Props) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [size, setSize] = useState({ bar: 58, panel: 500 });
  const [focused, setFocused] = useState(false);
  const [placeholder, setPlaceholder] = useState(QUESTIONS[0]);
  const previousOpen = useRef(isOpen);
  const previousReady = useRef<boolean | null>(null);
  const focusedRef = useRef(false);
  const typing = useRef({ phrase: 0, chars: 0, deleting: false, hold: 0 });
  const compact = !ready && !isOpen;

  useEffect(() => {
    const node = document.createElement("div");
    node.className = styles.positioner;
    node.style.visibility = "hidden";
    node.style.pointerEvents = "none";
    document.body.appendChild(node);
    setHost(node);
    return () => { node.remove(); };
  }, []);

  usePortfolioScrollLock(isOpen);

  useLayoutEffect(() => {
    if (!host) return;
    let frame = 0;
    let settle = 0;
    let transitioning = false;
    const fixed = (bottom: number, x: number, w: number) => {
      if (host.parentElement !== document.body) document.body.appendChild(host);
      host.className = styles.positioner;
      Object.assign(host.style, { position: "fixed", top: `${bottom}px`, left: `${x}px`, width: `${w}px`, transform: "translate(-50%, -100%)" });
    };
    const dock = (slot: HTMLElement) => {
      if (host.parentElement !== slot) slot.appendChild(host);
      host.className = `${styles.positioner} ${styles.docked}`;
      Object.assign(host.style, { position: "relative", top: "auto", left: "auto", width: "100%", transform: "none", transition: "none" });
    };
    const measure = (toggle = false) => {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vv = window.visualViewport;
      const vh = vv?.height ?? window.innerHeight;
      const offset = vv?.offsetTop ?? 0;
      const mobile = vw < 768;
      const gutter = mobile ? 24 : 48;
      const bar = vw < 640 ? 58 : 64;
      const y = window.scrollY;
      const home = pathname === "/";
      // Philosophy fades to zero at 2700px in the existing Overlay.
      // The canvas, scroll thresholds and loader are otherwise unchanged.
      const nowReady = !home || Boolean(document.getElementById("what-i-do") && y >= ASHLI_REVEAL_SCROLL_Y);
      const keyboard = Boolean(vv && vh < window.innerHeight - 120);
      const floatBottom = offset + vh - (keyboard ? 12 : 24);
      const floatWidth = Math.max(56, Math.min(530, vw - 2 * gutter));
      let bottom = floatBottom;
      let x = vw / 2;
      let w = floatWidth;
      const slot = home ? document.getElementById("ashli-dock-slot") : null;
      const r = slot?.getBoundingClientRect();
      const canDock = Boolean(nowReady && slot && r && r.width > 0 && r.bottom <= floatBottom && !keyboard);
      if (nowReady && r && r.width > 0 && !keyboard) {
        const progress = clamp((floatBottom + 100 - r.bottom) / 100, 0, 1);
        w += (r.width - w) * progress;
        x += (r.left + r.width / 2 - x) * progress;
        bottom = Math.min(floatBottom, r.bottom);
      }
      if (focusedRef.current && host.parentElement !== slot) { bottom = floatBottom; w = floatWidth; x = vw / 2; }
      const modeChanged = previousReady.current !== null && previousReady.current !== nowReady;
      previousReady.current = nowReady;
      setReady(nowReady);
      if (!nowReady && !isOpen) {
        bottom = offset + vh - 24;
        w = 56;
        x = vw - gutter - w / 2;
      }
      const panel = Math.max(bar, Math.min(600, vh - (keyboard ? 24 : 48)));
      setSize(old => old.bar === bar && old.panel === panel ? old : { bar, panel });
      if (isOpen) { bottom = floatBottom; w = Math.min(560, vw - 2 * gutter); x = vw / 2; }
      if ((toggle || modeChanged) && !reduce && !keyboard) {
        window.clearTimeout(settle);
        const duration = modeChanged && !toggle && !isOpen ? 0.9 : MORPH_SECONDS;
        const before = host.getBoundingClientRect();
        host.style.transition = "none";
        if (before.width && before.height) fixed(before.bottom, before.left + before.width/2, before.width);
        else fixed(bottom,x,w);
        void host.offsetWidth;
        transitioning = true;
        const timing = `${duration}s cubic-bezier(.22,1,.36,1)`;
        host.style.transition = modeChanged && !toggle && !isOpen
          ? `top ${timing}, left ${timing}, width .76s cubic-bezier(.22,1,.36,1) .10s`
          : `top ${timing}, left ${timing}, width ${timing}`;
        fixed(bottom,x,w);
        settle = window.setTimeout(() => { transitioning = false; host.style.transition = "none"; measure(); }, duration * 1000 + 35);
        return;
      }
      if (transitioning && !keyboard) return;
      if (transitioning) { window.clearTimeout(settle); transitioning = false; }
      host.style.transition = "none";
      // Never reparent a focused input during typing; it could close the keyboard.
      // Reconcile the position as soon as focus is released.
      if (!isOpen && focusedRef.current && host.parentElement === slot) return;
      if (!isOpen && canDock && slot && !focusedRef.current) dock(slot);
      else fixed(bottom,x,w);
    };
    const toggle = previousOpen.current !== isOpen;
    previousOpen.current = isOpen;
    measure(toggle);
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; measure(); });
    };
    const onScroll = () => schedule();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("scroll", schedule);
    host.addEventListener("focusout", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    const main = document.querySelector("main");
    if (main) ro.observe(main);
    const mo = new MutationObserver(schedule);
    mo.observe(main ?? document.body, { childList: true, subtree: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule); window.visualViewport?.removeEventListener("scroll", schedule);
      host.removeEventListener("focusout", schedule);
      ro.disconnect(); mo.disconnect();
    };
  }, [host, pathname, isOpen, reduce]);

  useLayoutEffect(() => {
    if (!host) return;
    host.style.visibility = "visible";
    host.style.pointerEvents = "auto";
  }, [host]);
  useEffect(() => { onReadyChange?.(ready); }, [ready, onReadyChange]);

  useEffect(() => {
    if (!ready || isOpen || focused || input || reduce) return;
    let timer = 0;
    const tick = () => {
      const t = typing.current; const phrase = QUESTIONS[t.phrase]; let delay = 55;
      if (!t.deleting && t.chars < phrase.length) { t.chars++; setPlaceholder(phrase.slice(0, t.chars) + "|"); }
      else if (!t.deleting && t.hold < 4) { t.hold++; setPlaceholder(phrase + (t.hold % 2 ? "" : "|")); delay = 550; }
      else { t.deleting = true; if (t.chars > 0) { t.chars--; setPlaceholder(phrase.slice(0,t.chars) + "|"); delay = 25; }
        else { t.phrase = (t.phrase + 1) % QUESTIONS.length; t.deleting = false; t.hold = 0; delay = 300; } }
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, 250); return () => window.clearTimeout(timer);
  }, [ready, isOpen, focused, input, reduce]);

  if (!host) return null;
  return <>
    {isOpen && createPortal(<div className={styles.backdrop} aria-hidden="true" />, document.body)}
    {createPortal(
      <motion.div className={`${styles.surface} ${isOpen ? styles.expanded : ""} ${compact ? styles.compact : ""}`} initial={false} animate={{ height: isOpen ? size.panel : compact ? 56 : size.bar, borderRadius: isOpen ? 26 : compact ? 28 : size.bar / 2 }} transition={{ duration: reduce ? 0 : MORPH_SECONDS, ease: [...ease] as [number, number, number, number] }}>
        <AnimatePresence initial={false}>
          {isOpen && <motion.div key="conversation" className={styles.conversation} initial={{ opacity: 0, y: 10, filter: "blur(5px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: 5, filter: "blur(3px)", transition: { duration: reduce ? 0 : 0.16 } }} transition={{ duration: reduce ? 0 : 0.32, delay: reduce ? 0 : 0.15 }}>{children}</motion.div>}
        </AnimatePresence>
        <button
          type="button"
          className={styles.heroAvatar}
          tabIndex={compact ? 0 : -1}
          aria-hidden={!compact}
          aria-label="Open AI Assistant"
          onClick={onOpen}
        >
          <img src="/images/ai_avatar.png" alt="" className={styles.heroAvatarImage} />
          <span className={styles.heroPulse} aria-hidden="true" />
        </button>
        <div className={styles.composer} aria-hidden={compact}>
          <form className={styles.bar} onSubmit={e => { e.preventDefault(); if (input.trim() && !isLoading) { if (!isOpen) e.currentTarget.querySelector("input")?.blur(); onSend(); } }}>
            <button type="button" tabIndex={compact ? -1 : 0} className={styles.starButton} onClick={onOpen} aria-label="Open Ashli AI conversation"><GoldStars className={styles.stars} /></button>
            <div className={styles.fields}>
              <input tabIndex={compact ? -1 : 0} className={styles.input} type="text" aria-label="Ask Ashli AI about Ashish" autoComplete="off" enterKeyHint="send" value={input} onChange={e => onInputChange(e.target.value)} onFocus={() => { focusedRef.current = true; setFocused(true); }} onBlur={() => { focusedRef.current = false; setFocused(false); }} placeholder={isOpen ? "Ask a follow-up..." : focused || reduce ? QUESTIONS[0] : placeholder} disabled={isLoading} />
              <button tabIndex={compact ? -1 : 0} type="submit" className={styles.send} disabled={isLoading || !input.trim()} aria-label="Send question"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V4M6 10l6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
            </div>
          </form>
        </div>
      </motion.div>, host)}
  </>;
}
