import { useLayoutEffect, useRef } from "react";
import { createBook } from "../lib/bookEngine.js";
import Footer from "./Footer.jsx";

// Flip mode. React renders every page inside a "leaf"; the engine measures, fits and peels them.
export default function Book({ pages, onReady, onPage }) {
  const bookRef = useRef(null);
  const nextRef = useRef(null);
  const prevRef = useRef(null);

  // Callbacks come from the parent on every render; keep the latest without restarting the engine.
  const cb = useRef({ onReady, onPage });
  cb.current = { onReady, onPage };

  useLayoutEffect(() => {
    const engine = createBook({
      book: bookRef.current,
      strip: document.querySelector(".strip"),
      nextC: nextRef.current,
      prevC: prevRef.current,
      onChange: (page) => cb.current.onPage(page),
    });
    cb.current.onReady(engine);
    return () => {
      engine.destroy();
      cb.current.onReady(null);
    };
  }, []);

  const total = pages.length;
  return (
    <div id="book" ref={bookRef}>
      {pages.map((Page, i) => (
        <div className="leaf" key={i} style={{ zIndex: total - i }}>
          <div className="front" tabIndex={0} role="region" aria-label={`Page ${i + 1} of ${total}`}>
            <div className="fitspace">
              <div className="fitbox">
                <Page />
                {i === total - 1 && <Footer />}
              </div>
            </div>
          </div>
          <div className="cast" />
          <div className="shade" />
          <div className="fold">
            <div className="foldshade" />
          </div>
        </div>
      ))}
      <div className="corner next" role="button" tabIndex={0} aria-label="Turn to the next page" ref={nextRef} />
      <div className="corner prev" role="button" tabIndex={0} aria-label="Turn back to the previous page" ref={prevRef} />
    </div>
  );
}
