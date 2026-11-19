import { useCallback, useEffect, useState } from "react";

const KEY = "nahla-mode";
const BOOK_QUERY = "(min-width: 861px) and (min-height: 520px)";
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function readPref() {
  try {
    return localStorage.getItem(KEY);
  } catch (e) {
    return null;
  }
}

const compute = () =>
  window.matchMedia(BOOK_QUERY).matches && !window.matchMedia(REDUCE_QUERY).matches;

// Flip mode is for desktop-sized windows and for people who have not asked for reduced motion.
// Everyone else, or anyone who switches it off, gets the normal scrolling page.
export default function useBookMode() {
  const [can, setCan] = useState(compute);
  const [pref, setPrefState] = useState(readPref);

  useEffect(() => {
    const a = window.matchMedia(BOOK_QUERY);
    const b = window.matchMedia(REDUCE_QUERY);
    const update = () => setCan(compute());
    a.addEventListener("change", update);
    b.addEventListener("change", update);
    return () => {
      a.removeEventListener("change", update);
      b.removeEventListener("change", update);
    };
  }, []);

  const setPref = useCallback((value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch (e) {
      /* storage can be blocked; the choice then only lasts for this visit */
    }
    setPrefState(value);
  }, []);

  return { can, useBook: can && pref !== "scroll", setPref };
}
