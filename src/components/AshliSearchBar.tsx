"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import styles from "./AshliSearchBar.module.css";

const QUESTIONS = [
  "Ask me anything about Ashish...",
  "What does Ashish do at Bajaj Finserv?",
  "How much experience does Ashish have?",
  "What are Ashish's design skills?",
  "What projects has Ashish worked on?",
  "What design tools does Ashish use?",
  "What is Ashish's design process?",
  "Does Ashish have fintech experience?",
  "Does Ashish create motion graphics?",
  "Why should we hire Ashish?",
  "How can I contact Ashish?",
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

/** Insert immediately before the existing footer in Contact.tsx. */
export function AshliDockSection() {
  const reduce = useReducedMotion();
  return (
    <section id="ashli-intelligence" className={styles.section} aria-labelledby="ashli-intelligence-title">
      <motion.div
        className={styles.sectionCopy}
        initial={reduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.eyebrow}>✧ INTRODUCING ASHLI AI</div>
        <h2 id="ashli-intelligence-title" className={styles.heading}>
          Curiosity meets<br />
          <span>Intelligence.</span>
        </h2>
        <p className={styles.description}>A more personal way to explore Ashish&apos;s portfolio.</p>
      </motion.div>
      {/* The same globally mounted input docks onto this empty target. */}
      <div id="ashli-dock-slot" className={styles.dockSlot} aria-hidden="true" />
      <motion.p
        className={styles.credit}
        initial={reduce ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.1 }}
      >POWERED BY ASHLI AI</motion.p>
    </section>
  );
}

type Geometry = { ready: boolean; top: number; left: number; width: number; height: number; docked: boolean };
const INITIAL: Geometry = { ready: false, top: 0, left: 0, width: 56, height: 58, docked: false };
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

interface Props {
  input: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  onOpen: () => void;
  isOpen: boolean;
  isLoading: boolean;
  onReadyChange: (ready: boolean) => void;
}

/** Pure UI: all questions, responses and history are owned by CustomAIChat. */
export default function AshliSearchBar({ input, onInputChange, onSend, onOpen, isOpen, isLoading, onReadyChange }: Props) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [geometry, setGeometry] = useState<Geometry>(INITIAL);
  const [entered, setEntered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [placeholder, setPlaceholder] = useState(QUESTIONS[0]);
  const typing = useRef({ phrase: 0, chars: 0, deleting: false, hold: 0 });
  const visible = geometry.ready && !isOpen;

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const vw = window.innerWidth;
      const vv = window.visualViewport;
      const vh = vv?.height ?? window.innerHeight;
      const offset = vv?.offsetTop ?? 0;
      const home = pathname === "/";
      const firstContent = document.getElementById("what-i-do");
      // Read the existing section position. No Hero or canvas animation is changed.
      const ready = !home || Boolean(firstContent && firstContent.getBoundingClientRect().top <= 0);
      const mobile = vw < 640;
      const height = mobile ? 58 : 64;
      const floatingTop = Math.max(offset + 8, offset + vh - height - 24);
      // Leave room for the existing bottom-right scroll-to-top controls.
      const floatingWidth = Math.max(56, Math.min(530, vw - (mobile ? 100 : 160)));
      const floatingLeft = mobile ? (vw - 68) / 2 : vw / 2;
      let next: Geometry = { ready, top: floatingTop, left: floatingLeft, width: floatingWidth, height, docked: false };
      const slot = home ? document.getElementById("ashli-dock-slot") : null;
      if (slot) {
        const r = slot.getBoundingClientRect();
        const progress = clamp((floatingTop + 100 - r.top) / 100, 0, 1);
        if (progress > 0 && r.width > 0) {
          next = {
            ready,
            top: Math.min(floatingTop, r.top),
            left: floatingLeft + (r.left + r.width / 2 - floatingLeft) * progress,
            width: floatingWidth + (r.width - floatingWidth) * progress,
            height: height + (r.height - height) * progress,
            docked: progress >= 1,
          };
          // Don't let the input cover the keyboard while composing on mobile.
          if (focused && vv && vh < window.innerHeight - 120) {
            next.top = clamp(next.top, offset + 8, floatingTop);
          }
        }
      }
      setGeometry((prev) => Object.keys(next).every((k) => prev[k as keyof Geometry] === next[k as keyof Geometry]) ? prev : next);
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; measure(); });
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("scroll", schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    // Home content appears only after the existing loader finishes.
    const mo = new MutationObserver(schedule);
    mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("scroll", schedule);
      ro.disconnect();
      mo.disconnect();
    };
  }, [pathname, focused]);

  useEffect(() => { onReadyChange(geometry.ready); }, [geometry.ready, onReadyChange]);
  useEffect(() => { if (!visible) setFocused(false); }, [visible]);

  useEffect(() => {
    if (!visible || entered) return;
    if (reduce) { setEntered(true); return; }
    const timer = window.setTimeout(() => setEntered(true), 1150);
    return () => window.clearTimeout(timer);
  }, [visible, entered, reduce]);

  useEffect(() => {
    if (!visible || focused || input || reduce) return;
    let timer = 0;
    const tick = () => {
      const t = typing.current;
      const phrase = QUESTIONS[t.phrase];
      let delay = 55;
      if (!t.deleting && t.chars < phrase.length) {
        t.chars++;
        setPlaceholder(phrase.slice(0, t.chars) + "|");
      } else if (!t.deleting && t.hold < 4) {
        t.hold++;
        setPlaceholder(phrase + (t.hold % 2 ? "" : "|"));
        delay = 550;
      } else {
        t.deleting = true;
        if (t.chars > 0) {
          t.chars--;
          setPlaceholder(phrase.slice(0, t.chars) + "|");
          delay = 25;
        } else {
          t.phrase = (t.phrase + 1) % QUESTIONS.length;
          t.deleting = false;
          t.hold = 0;
          delay = 300;
        }
      }
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, 250);
    return () => window.clearTimeout(timer);
  }, [visible, focused, input, reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ashli-gold-search"
          layoutId="ashli-gold-surface"
          className={styles.floating}
          style={{ x: "-50%" }}
          initial={reduce || entered ? { opacity: 0 } : { opacity: 0, top: geometry.top + 80, left: geometry.left, width: 56, height: geometry.height, scale: 0.86 }}
          animate={{ opacity: 1, top: geometry.top, left: geometry.left, width: geometry.width, height: geometry.height, scale: 1 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.15 } }}
          transition={reduce ? { duration: 0 } : {
            layout: { type: "spring", stiffness: 240, damping: 29 },
            top: { duration: entered ? 0.18 : 0.62, ease: [0.16, 1, 0.3, 1] },
            left: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
            width: { delay: entered ? 0 : 0.42, duration: entered ? 0.35 : 0.72, ease: [0.16, 1, 0.3, 1] },
            height: { duration: 0.3 }, opacity: { duration: 0.25 }, scale: { duration: 0.45 },
          }}
        >
          <form className={styles.bar} onSubmit={(e) => { e.preventDefault(); if (input.trim() && !isLoading) onSend(); }}>
            <button type="button" className={styles.starButton} onClick={onOpen} aria-label="Open Ashli AI conversation">
              <GoldStars className={styles.stars} />
            </button>
            <motion.div className={styles.fields} initial={{ opacity: reduce || entered ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ delay: reduce || entered ? 0 : 0.8, duration: reduce ? 0 : 0.3 }}>
              <input
                className={styles.input}
                type="text"
                aria-label="Ask Ashli AI about Ashish"
                autoComplete="off"
                enterKeyHint="send"
                value={input}
                onChange={(e) => onInputChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={focused || reduce ? QUESTIONS[0] : placeholder}
                disabled={isLoading}
              />
              <button type="submit" className={styles.send} disabled={isLoading || !input.trim()} aria-label="Send question">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V4M6 10l6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </motion.div>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
