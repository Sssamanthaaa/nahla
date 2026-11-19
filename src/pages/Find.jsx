import content from "../content.js";
import Photo from "../components/Photo.jsx";
import { linkProps } from "../lib/links.js";
import { st } from "../lib/st.js";

function DirItem({ name, label, text }) {
  return (
    <li>
      <a {...linkProps(name)}>
        <span className="mono">{label}</span>
        <span className="n">{text}</span>
        <span className="mono" aria-hidden="true">→</span>
      </a>
    </li>
  );
}

export default function Find() {
  const handle = content.links.instagram && content.links.instagram.handle;
  return (
    <section id="find" className="find">
      <div className="wrap">
        <div className="phead">
          <h2>Find me</h2>
          <span className="hand">write me!</span>
          <span className="mono">Panel 5</span>
        </div>
        <div className="board">
          <div className="sheet r-1 z3" style={st("grid-column:1/9;grid-row:1/4")}>
            <p className="kick">Directory · Where you can find me</p>
            <ul className="dir">
              <DirItem name="instagram" label="Instagram" text={handle || "Add handle"} />
              <DirItem name="depop" label="Depop" text="Shop the closet" />
              <DirItem name="pinterest" label="Pinterest" text="Mood boards" />
              <DirItem name="linkedin" label="LinkedIn" text="Work together" />
            </ul>
          </div>
          <div className="polaroid r5 z4" style={st("grid-column:9/12;grid-row:1/4;margin-top:30px")}>
            <Photo id="find-photo" alt="Nahla" label="17 · Photo" className="pk" />
            <p className="hand">say hi ♡</p>
          </div>
        </div>
      </div>
      <a className="curl" href="#ad" aria-label="Turn the page: The ad" />
      <span className="folio" aria-hidden="true">Nahla Weekly · 06</span>
    </section>
  );
}
