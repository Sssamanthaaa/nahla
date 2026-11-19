import { useEffect } from "react";

// Gentle parallax in scroll mode: photos, polaroids and badges drift at slightly different speeds.
export default function useParallax(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (window.matchMedia("(max-width: 860px)").matches) return undefined;

    const items = [...document.querySelectorAll(".board > .photo, .board > .polaroid, .board > .badge")];
    const speeds = [0.05, -0.04, 0.07, -0.03];
    items.forEach((el, i) => {
      el._k = speeds[i % speeds.length];
    });
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const off = (r.top + r.height / 2 - vh / 2) * el._k;
        el.style.translate = "0 " + Math.max(-28, Math.min(28, off)).toFixed(1) + "px";
      });
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      items.forEach((el) => {
        el.style.translate = "";
      });
    };
  }, [enabled]);
}
