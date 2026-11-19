// The black strip across the top: issue line, panel links, and in flip mode the page controls.
export default function TopBar({ can, useBook, onToggleMode, book, page, total }) {
  return (
    <div className="strip mono">
      <div className="wrap">
        <span>Nahla Weekly · Issue 01 · Fall 2026</span>
        <nav aria-label="Panels">
          <a href="#about">About</a>
          <a href="#niches">Niches</a>
          <a href="#skills">Skills</a>
          <a href="#play">Quiz</a>
          <a href="#find">Find me</a>
          <a href="#ad">Ad</a>
        </nav>
        {useBook && book && (
          <span className="pager mono">
            <button type="button" id="pgPrev" aria-label="Previous page" onClick={() => book.prev()}>
              &lsaquo;
            </button>
            <span id="pgCount">Page {page + 1} / {total}</span>
            <button type="button" id="pgNext" aria-label="Next page" onClick={() => book.next()}>
              &rsaquo;
            </button>
          </span>
        )}
        {can && (
          <button type="button" className="modebtn mono" onClick={onToggleMode}>
            {useBook ? "Scroll mode" : "Flip mode"}
          </button>
        )}
      </div>
    </div>
  );
}
