V5.1 manual edit instructions — CustomAIChat.tsx
GitHub editor: https://github.com/ashishmali234-design/portfolio/edit/ashli-v5-mobile-update/src/components/CustomAIChat.tsx
Do not replace the whole file. Make the edits below in descending line order.

LINES 772–776
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/CustomAIChat.tsx#L772-L776
Find:
    initial={{ opacity: 0, scale: 0.9, y: 15, filter: "blur(5px)" }}
    animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
    exit={{ opacity: 0, scale: 0.95, y: 10, filter: "blur(5px)" }}

            transition={{ type: "spring", stiffness: 350, damping: 25 }}
Replace with:
    initial={reduceWelcomeMotion ? false : { opacity: 0, scale: 0.96, y: 12, filter: "blur(8px)" }}
    animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
    exit={{ opacity: 0, scale: 0.98, y: 8, filter: "blur(6px)", transition: { duration: reduceWelcomeMotion ? 0 : 0.30, ease: "easeInOut" } }}

            transition={{ duration: reduceWelcomeMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}

----------------------------------------

LINES 566–566
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/CustomAIChat.tsx#L566-L566
Find:
    { text: "Why hire Ashish?", prompt: "Why should we hire Ashish?" },
Replace with:
    { text: "Why hire Ashish?", prompt: "Why should you hire Ashish?" },

----------------------------------------

LINES 430–437
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/CustomAIChat.tsx#L430-L437
Find:
    const fallbackTimer = setTimeout(() => {
      if (window.scrollY < 100) setShowWelcome(true);
    }, 2500);

    const handleHeroAnimationComplete = () => {
      clearTimeout(fallbackTimer);
      if (window.scrollY < 100) setShowWelcome(true);
    };
Replace with:
    const offerWelcome = () => {
      if (!welcomeOfferedRef.current && window.scrollY < 100) {
        welcomeOfferedRef.current = true;
        setShowWelcome(true);
      }
    };
    const fallbackTimer = setTimeout(offerWelcome, 2500);

    const handleHeroAnimationComplete = () => {
      clearTimeout(fallbackTimer);
      offerWelcome();
    };

----------------------------------------

LINES 350–350
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/CustomAIChat.tsx#L350-L350
Find:
export default function CustomAIChat() {
Replace with:
export default function CustomAIChat() {
  const reduceWelcomeMotion = useReducedMotion() === true;
  const welcomeOfferedRef = useRef(false);

----------------------------------------

LINES 4–4
https://github.com/ashishmali234-design/portfolio/blob/ashli-v5-mobile-update/src/components/CustomAIChat.tsx#L4-L4
Find:
import { motion, AnimatePresence } from "framer-motion";
Replace with:
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

----------------------------------------
