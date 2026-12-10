"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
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

export function AshliDockSection() {
  const reduce = useReducedMotion();
  const hidden = { opacity: 0, y: 22, filter: "blur(9px)" };
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <section id="ashli-intelligence" className={styles.section} aria-labelledby="ashli-intelligence-title">
      <motion.div className={styles.sectionCopy} initial={reduce ? false : "hidden"} whileInView="shown" viewport={{ amount: 0.3 }} variants={{ hidden: {}, shown: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }}>
        <motion.div className={styles.eyebrow} variants={{ hidden, shown }} transition={{ duration: reduce ? 0 : 0.65 }}>✧ INTRODUCING ASHLI AI</motion.div>
        <motion.h2 id="ashli-intelligence-title" className={styles.heading} variants={{ hidden, shown }} transition={{ duration: reduce ? 0 : 0.85 }}>Curiosity meets<br /><span>Intelligence.</span></motion.h2>
        <motion.p className={styles.description} variants={{ hidden, shown }} transition={{ duration: reduce ? 0 : 0.65 }}>A more personal way to explore Ashish&apos;s portfolio.</motion.p>
      </motion.div>
      <div id="ashli-dock-slot" className={styles.dockSlot} aria-hidden="true" />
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
  onReadyChange: (ready: boolean) => void;
  children: ReactNode;
}
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
const ease = [0.16, 1, 0.3, 1] as const;

export default function AshliSearchBar({ input, onInputChange, onSend, onOpen, isOpen, isLoading, onReadyChange, children }: Props) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const anchor = useMotionValue(0);
  const center = useMotionValue(0);
  const width = useMotionValue(0);
  const [ready, setReady] = useState(false);
  const [size, setSize] = useState({ bar: 58, panel: 500 });
  const [onscreen, setOnscreen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [focused, setFocused] = useState(false);
  const focusedRef = useRef(false);
  const [placeholder, setPlaceholder] = useState(QUESTIONS[0]);
  const previousOpen = useRef(isOpen);
  const initialized = useRef(false);
  const typing = useRef({ phrase: 0, chars: 0, deleting: false, hold: 0 });
  const visible = (ready && onscreen) || isOpen;

  useEffect(() => {
    let frame = 0;
    let animations: Array<{ stop: () => void }> = [];
    let transitionUntil = 0;
    const stop = () => { animations.forEach(a => a.stop()); animations = []; transitionUntil = 0; };
    const measure = (toggle = false) => {
      const vw = window.innerWidth;
      const vv = window.visualViewport;
      const vh = vv?.height ?? window.innerHeight;
      const offset = vv?.offsetTop ?? 0;
      const mobile = vw < 640;
      const bar = mobile ? 58 : 64;
      const floatBottom = offset + vh - (mobile ? 16 : 24);
      const first = document.getElementById("what-i-do");
      const nowReady = pathname !== "/" || Boolean(first && first.getBoundingClientRect().top <= 0);
      const floatWidth = Math.min(530, vw - 24);
      let bottom = floatBottom;
      let w = floatWidth;
      let x = vw / 2;
      const slot = pathname === "/" ? document.getElementById("ashli-dock-slot") : null;
      if (slot) {
        const r = slot.getBoundingClientRect();
        const progress = clamp((floatBottom + 110 - r.bottom) / 110, 0, 1);
        if (r.width > 0 && progress > 0) {
          bottom = Math.min(floatBottom, r.bottom);
          w = floatWidth + (r.width - floatWidth) * progress;
          x = vw / 2 + (r.left + r.width / 2 - vw / 2) * progress;
        }
      }
      const keyboard = Boolean(vv && vh < window.innerHeight - 120);
      if (keyboard && focusedRef.current) bottom = clamp(bottom, offset + bar + 8, floatBottom);
      setOnscreen(bottom > offset + 2);
      setReady(nowReady);
      const panel = Math.max(0, Math.min(600, vh - 28));
      if (isOpen) {
        bottom = offset + vh - 12;
        w = Math.min(nowReady ? 540 : 400, vw - 24);
        x = nowReady ? vw / 2 : vw - w / 2 - 12;
      }
      setSize(old => old.bar === bar && old.panel === panel ? old : { bar, panel });
      if (toggle && initialized.current && !reduce) {
        stop();
        const opts = { duration: 0.45, ease: [...ease] as [number, number, number, number] };
        animations = [animate(anchor, bottom, opts), animate(width, w, opts), animate(center, x, opts)];
        transitionUntil = performance.now() + 460;
      } else if (performance.now() >= transitionUntil || keyboard) {
        stop();
        anchor.set(bottom); width.set(w); center.set(x);
      }
      initialized.current = true;
    };
    const toggle = previousOpen.current !== isOpen;
    previousOpen.current = isOpen;
    measure(toggle);
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; measure(); });
    };
    const onScroll = () => { if (!isOpen) stop(); schedule(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("scroll", schedule);
    const ro = new ResizeObserver(schedule); ro.observe(document.body);
    const mo = new MutationObserver(schedule); mo.observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true });
    return () => {
      stop(); if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule); window.visualViewport?.removeEventListener("scroll", schedule);
      ro.disconnect(); mo.disconnect();
    };
  }, [pathname, isOpen, reduce, anchor, center, width]);

  useEffect(() => { onReadyChange(ready); }, [ready, onReadyChange]);
  useEffect(() => {
    if (!ready || !onscreen || entered || isOpen) return;
    const timer = window.setTimeout(() => setEntered(true), reduce ? 0 : 950);
    return () => window.clearTimeout(timer);
  }, [ready, onscreen, entered, isOpen, reduce]);

  useEffect(() => {
    if (!visible || isOpen || focused || input || reduce) return;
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
  }, [visible, isOpen, focused, input, reduce]);

  return (
    <motion.div className={styles.positioner} style={{ top: anchor, left: center, width, x: "-50%", y: "-100%", visibility: visible ? "visible" : "hidden", pointerEvents: visible ? "auto" : "none" }} aria-hidden={!visible}>
      <motion.div className={`${styles.surface} ${isOpen ? styles.expanded : ""} ${visible && ready && !entered && !isOpen && !reduce ? styles.entrance : ""}`} initial={false} animate={{ height: isOpen ? size.panel : size.bar, borderRadius: isOpen ? 24 : 999 }} transition={{ duration: reduce ? 0 : 0.46, ease: [...ease] as [number, number, number, number] }}>
        <AnimatePresence initial={false}>
          {isOpen && <motion.div key="conversation" className={styles.conversation} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: reduce ? 0 : 0.18 }}>{children}</motion.div>}
        </AnimatePresence>
        <div className={styles.composer}>
          <form className={styles.bar} onSubmit={e => { e.preventDefault(); if (input.trim() && !isLoading) onSend(); }}>
            <button type="button" tabIndex={visible ? 0 : -1} className={styles.starButton} onClick={onOpen} aria-label="Open Ashli AI conversation"><GoldStars className={styles.stars} /></button>
            <div className={styles.fields}>
              <input tabIndex={visible ? 0 : -1} className={styles.input} type="text" aria-label="Ask Ashli AI about Ashish" autoComplete="off" enterKeyHint="send" value={input} onChange={e => onInputChange(e.target.value)} onFocus={() => { focusedRef.current = true; setFocused(true); }} onBlur={() => { focusedRef.current = false; setFocused(false); }} placeholder={isOpen ? "Ask a follow-up question..." : focused || reduce ? QUESTIONS[0] : placeholder} disabled={isLoading} />
              <button tabIndex={visible ? 0 : -1} type="submit" className={styles.send} disabled={isLoading || !input.trim()} aria-label="Send question"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V4M6 10l6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
            </div>
          </form>
        </div>
        {!entered && ready && !isOpen && !reduce && <span className={styles.introOrb} aria-hidden="true"><GoldStars className={styles.stars} /></span>}
      </motion.div>
    </motion.div>
  );
}
