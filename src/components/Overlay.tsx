V5.1 manual edit instructions — Overlay.tsx
GitHub editor: https://github.com/ashishmali234-design/portfolio/edit/ashli-v5-mobile-update/src/components/Overlay.tsx
Do not replace the whole file. Make the edits below in descending line order.

LINES 198–198
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/Overlay.tsx#L198-L198
Find:
style={{ y: y3, opacity: opacity3, pointerEvents: pointerEvents3 }}
Replace with:
style={{ y: y3, opacity: opacity3, filter: reduced ? "none" : blur3, pointerEvents: pointerEvents3 }}

----------------------------------------

LINES 156–156
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/Overlay.tsx#L156-L156
Find:
style={{ y: y2, opacity: opacity2, pointerEvents: pointerEvents2 }}
Replace with:
style={{ y: y2, opacity: opacity2, filter: reduced ? "none" : blur2, pointerEvents: pointerEvents2 }}

----------------------------------------

LINES 105–107
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/Overlay.tsx#L105-L107
Find:
            <span className="text-[12px] md:text-sm font-bold tracking-[0.25em] text-white/40 uppercase mb-3 block">
              {greetingHeader}
            </span>
Replace with:
            <motion.span className="text-[12px] md:text-sm font-bold tracking-[0.25em] text-white/40 uppercase mb-3 block"
              initial={reduced ? false : { opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: reduced ? 0 : 0.65, ease: "easeOut" }}>
              {greetingHeader}
            </motion.span>

----------------------------------------

LINES 98–98
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/Overlay.tsx#L98-L98
Find:
style={{ y: y1, opacity: opacity1, scale: scale1, pointerEvents: heroPointerEvents }}
Replace with:
style={{ y: y1, opacity: opacity1, scale: scale1, filter: reduced ? "none" : blur1, pointerEvents: heroPointerEvents }}

----------------------------------------

LINES 89–89
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/Overlay.tsx#L89-L89
Find:
  // Scroll Indicator transforms (Stay visible until scrollytelling completes)
Replace with:
  // Keep all original scroll positions and fades; blur follows the same progress.
  const blur1 = useTransform(scrollY, [0, 70, 200], ["blur(0px)", "blur(0px)", "blur(8px)"]);
  const blur2 = useTransform(scrollY, [400, 600, 1200, 1500], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);
  const blur3 = useTransform(scrollY, [1600, 1800, 2400, 2700], ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"]);

  // Scroll Indicator transforms (Stay visible until scrollytelling completes)

----------------------------------------

LINES 24–24
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/Overlay.tsx#L24-L24
Find:
  const { scrollY } = useScroll();
Replace with:
  const { scrollY } = useScroll();
  const reduced = useReducedMotion() === true;

----------------------------------------

LINES 4–4
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/Overlay.tsx#L4-L4
Find:
import { motion, useScroll, useTransform } from "framer-motion";
Replace with:
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

----------------------------------------
