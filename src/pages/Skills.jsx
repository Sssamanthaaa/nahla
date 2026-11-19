import content from "../content.js";
import Photo from "../components/Photo.jsx";
import { st } from "../lib/st.js";

const DRAFT_SKILLS = [
  "fashion illustration + sketching",
  "styling outfits for shoots",
  "sourcing, authenticating + pricing",
  "product photos + listing copy",
  "trend research + mood boards",
];

export default function Skills() {
  const skills = content.skills && content.skills.length ? content.skills : DRAFT_SKILLS;
  return (
    <section id="skills" className="skills">
      <div className="wrap">
        <div className="phead">
          <h2>Skill set</h2>
          <span className="hand">my sketches, my shop, my work</span>
          <span className="mono">Panel 3</span>
        </div>
        <div className="board">
          <div className="sheet r-2 z2" style={st("grid-column:1/7;grid-row:1/4")}>
            <p className="kick">Depop shop</p>
            <div className="tile-grid">
              <Photo id="shop-1" alt="Depop listing photo 1" label="08 · Listing" />
              <Photo id="shop-2" alt="Depop listing photo 2" label="09 · Listing" className="pk" />
              <Photo id="shop-3" alt="Depop listing photo 3" label="10 · Listing" className="tl" />
              <Photo id="shop-4" alt="Depop listing photo 4" label="11 · Listing" className="dk" />
              <Photo id="shop-5" alt="Depop listing photo 5" label="12 · Listing" className="ye" />
              <Photo id="shop-6" alt="Depop listing photo 6" label="13 · Listing" />
            </div>
          </div>
          <Photo
            id="sketch-1"
            alt="A fashion sketch by Nahla"
            label="14 · Sketch"
            className="pk r3 z3"
            style={st("grid-column:7/10;grid-row:1/4;--ar:3/4;margin-top:24px")}
          />
          <Photo
            id="sketch-2"
            alt="Another fashion sketch by Nahla"
            label="15 · Sketch"
            className="r-3 z2"
            style={st("grid-column:10/13;grid-row:1/4;--ar:3/4;margin-top:6px")}
          />
          <span className="tape r-3" aria-hidden="true" style={st("grid-column:7/9;grid-row:1;top:16px;left:-10px")} />
          <p
            className="hand z5 r5"
            aria-hidden="true"
            style={st("grid-column:7/11;grid-row:4;font-size:clamp(22px,2.6vw,32px);margin-top:12px")}
          >
            ↑ what I made for class
          </p>

          <div className="sheet lined z4 r2" style={st("grid-column:3/9;grid-row:4/7")}>
            <h3>Skill set</h3>
            <ul id="skillList">
              {skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="badge z5 r-5" style={st("grid-column:9/11;grid-row:5/7;max-width:130px;font-size:clamp(13px,1.8vw,20px);margin-left:20px")}>
            Hire me!
          </div>
        </div>
      </div>
      <a className="curl" href="#play" aria-label="Turn the page: Come play" />
      <span className="folio" aria-hidden="true">Nahla Weekly · 04</span>
    </section>
  );
}
