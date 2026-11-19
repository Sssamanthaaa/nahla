import { useEffect } from "react";

// Scroll mode: click a folded page corner and the page turns away, landing on the next panel.
export default function useCurlTurns(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = [];
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest(".curl");
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href"));
      const from = a.closest("section,header.cover");
      if (!target || !from) return;
      e.preventDefault();
      if (reduce) {
        target.scrollIntoView();
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        return;
      }
      from.classList.add("turning");
      timers.push(
        setTimeout(() => {
          const root = document.documentElement;
          const prev = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          target.scrollIntoView();
          root.style.scrollBehavior = prev;
          from.classList.remove("turning");
          target.classList.add("arriving");
          timers.push(setTimeout(() => target.classList.remove("arriving"), 650));
        }, 520)
      );
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      timers.forEach(clearTimeout);
    };
  }, [enabled]);
}
