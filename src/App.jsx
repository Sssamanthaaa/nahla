import { useState } from "react";
import Book from "./components/Book.jsx";
import Footer from "./components/Footer.jsx";
import TopBar from "./components/TopBar.jsx";
import useBookMode from "./hooks/useBookMode.js";
import useCurlTurns from "./hooks/useCurlTurns.js";
import useParallax from "./hooks/useParallax.js";
import About from "./pages/About.jsx";
import Ad from "./pages/Ad.jsx";
import Cover from "./pages/Cover.jsx";
import Find from "./pages/Find.jsx";
import Niches from "./pages/Niches.jsx";
import Play from "./pages/Play.jsx";
import Skills from "./pages/Skills.jsx";

// The cover and the six panels, in page order.
const PAGES = [Cover, About, Niches, Skills, Play, Find, Ad];

export default function App() {
  const { can, useBook, setPref } = useBookMode();
  const [book, setBook] = useState(null);
  const [page, setPage] = useState(0);

  useParallax(!useBook);
  useCurlTurns(!useBook);

  return (
    <>
      <TopBar
        can={can}
        useBook={useBook}
        onToggleMode={() => setPref(useBook ? "scroll" : "flip")}
        book={book}
        page={page}
        total={PAGES.length}
      />
      {useBook ? (
        <Book pages={PAGES} onReady={setBook} onPage={setPage} />
      ) : (
        <>
          {PAGES.map((Page, i) => (
            <Page key={i} />
          ))}
          <Footer />
        </>
      )}
    </>
  );
}
