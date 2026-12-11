"use client";

import { useState, useEffect, useRef } from "react";
import { useInView, motion, useReducedMotion } from "framer-motion";

export interface TypewriterSegment {
  text: string;
  className?: string;
}

interface TypewriterProps {
  text?: string;
  segments?: TypewriterSegment[];
  speed?: number;
  delay?: number;
  className?: string;
  trigger?: boolean;
}

export default function Typewriter({
  text,
  segments,
  speed = 40,
  delay = 0,
  className = "",
  trigger,
}: TypewriterProps) {
  const [charCount, setCharCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion() === true;
  const autoInView = useInView(ref, { once: false, amount: "some" });
  const isActivated = trigger !== undefined ? trigger : autoInView;
  const activeSegments = segments ?? (text ? [{ text }] : []);
  const fullText = activeSegments.map(s => s.text).join("");
  const totalChars = fullText.length;

  useEffect(() => {
    if (reduced) { setCharCount(totalChars); setHasStarted(true); return; }
    // Keep the last typed text in place while the fade-out plays.
    // Only reset it when the title enters again.
    if (!isActivated) { setHasStarted(false); return; }
    setHasStarted(false);
    setCharCount(0);
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;
    let current = 0;
    const type = () => {
      if (cancelled) return;
      current += 1;
      if (current === 1) setHasStarted(true);
      setCharCount(Math.min(current, totalChars));
      if (current < totalChars) timer = setTimeout(type, Math.max(1, speed));
    };
    timer = setTimeout(type, Math.max(0, delay));
    return () => { cancelled = true; clearTimeout(timer); };
  }, [isActivated, totalChars, fullText, speed, delay, reduced]);

  let currentOffset = 0;
  const visibleChars = reduced ? totalChars : charCount;
  const revealing = isActivated && hasStarted;
  // Let the blur clear over the typing duration, not before typing ends.
  const revealDuration = Math.max(0.85, Math.max(0, totalChars - 1) * Math.max(1, speed) / 1000 + 0.24);
  return (
    <span ref={ref} className={`${className} whitespace-pre-wrap inline-block min-w-px min-h-[1em] max-w-full`}>
      <span className="sr-only">{fullText}</span>
      <motion.span
        aria-hidden="true"
        className="inline-block max-w-full"
        initial={reduced ? false : { opacity: 0, filter: "blur(8px)" }}
        animate={reduced
          ? { opacity: 1, filter: "blur(0px)" }
          : revealing
            ? { opacity: [0, 1], filter: ["blur(8px)", "blur(3px)", "blur(0px)"] }
            : { opacity: 0, filter: "blur(8px)" }}
        transition={reduced
          ? { duration: 0 }
          : revealing
            ? {
                opacity: { duration: 0.48, ease: "easeOut" },
                filter: { duration: revealDuration, times: [0, 0.62, 1], ease: "easeOut" },
              }
            : { duration: 0.38, ease: "easeInOut" }}
      >
        {activeSegments.map((seg, idx) => {
          const segLen = seg.text.length;
          const start = currentOffset;
          currentOffset += segLen;
          if (visibleChars <= start) return null;
          const visibleLen = Math.min(segLen, visibleChars - start);
          if (seg.text === "AI" || seg.text === "Ai") {
            return (
              <span key={idx} className="relative inline-block mx-1 group font-sans font-bold">
                <span className="relative z-10 font-sans font-extrabold inline-flex items-baseline">
                  <span className="font-sans font-extrabold inline-flex items-baseline uppercase tracking-wide ai-outline">
                    {seg.text.slice(0, visibleLen)}
                  </span>
                </span>
                {visibleLen >= 2 && (
                  <motion.span
                    animate={reduced ? { opacity: 1, scale: 1, rotate: 0, y: 0 } : { opacity: [0.75, 1, 0.75], scale: [0.9, 1.15, 0.9], rotate: [0, 180, 360], y: [0, -3, 0] }}
                    transition={reduced ? { duration: 0 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-1/2 -translate-x-1/2 top-[-0.4em] pointer-events-none text-cyan-300"
                    style={{ filter: "drop-shadow(0 0 3px rgba(0, 240, 255, 0.9)) drop-shadow(0 0 8px rgba(0, 163, 255, 0.5))" }}
                  >
                    <svg className="w-[0.45em] h-[0.45em] fill-cyan-300" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
                    </svg>
                  </motion.span>
                )}
              </span>
            );
          }
          return <span key={idx} className={seg.className}>{seg.text.slice(0, visibleLen)}</span>;
        })}
        {!reduced && visibleChars < totalChars && (
          <span className="animate-blink inline-block w-[3px] bg-amber-400 h-[0.85em] ml-1.5 align-middle" />
        )}
      </motion.span>
    </span>
  );
}
