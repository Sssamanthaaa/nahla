import Photo from "../components/Photo.jsx";
import { st } from "../lib/st.js";
import { t } from "../lib/text.js";

export default function About() {
  return (
    <section id="about" className="about halftone">
      <div className="wrap">
        <div className="phead">
          <h2>About me</h2>
          <span className="hand">everything that's inspiring me</span>
          <span className="mono">Panel 1</span>
        </div>
        <div className="board">
          <Photo
            id="about-portrait"
            alt="Nahla"
            label="03 · Photo of Nahla"
            className="r-3 z2"
            style={st("grid-column:1/6;grid-row:1/7;--ar:3/4")}
          />
          <span className="tape pk r5" aria-hidden="true" style={st("grid-column:2/4;grid-row:1;top:-10px")} />
          <p
            className="hand z5 r-5"
            aria-hidden="true"
            style={st("grid-column:4/7;grid-row:1;font-size:clamp(26px,3vw,38px);color:var(--pinkd);margin-top:8px;margin-left:18px")}
          >
            ← that's me!
          </p>

          <div className="sheet z3 r1" style={st("grid-column:6/13;grid-row:1/5;margin-top:10px")}>
            <p className="kick">Feature · p. 01</p>
            <h3>The College of Alameda Journey</h3>
            <p className="lead">{t("about.lead", "Where Nahla learned how clothes are designed, styled and sold.")}</p>
            <div className="cols">
              <p>
                {t(
                  "about.body1",
                  "Classes in design, sewing and styling, and the first sketches that turned into real pieces. From there she opened her Depop shop and turned a love of thrifting into a small business."
                )}
              </p>
              <p>
                {t(
                  "about.body2",
                  "This issue covers what she makes, what she sells and what she loves. Add a few lines about a favorite project here."
                )}
              </p>
            </div>
          </div>

          <div className="sheet pink z4 r-2" style={st("grid-column:7/12;grid-row:5/8;margin-top:-6px")}>
            <p className="kick">Panel 1 · Sidebar</p>
            <h3>Starting on Depop</h3>
            <p>{t("about.depop", "From a first listing to a first sale, and a shop built around thrifted finds.")}</p>
          </div>
          <div className="polaroid z5 r5" style={st("grid-column:4/7;grid-row:6/9;margin-top:-10px")}>
            <Photo id="first-depop-sale" alt="Nahla's first Depop sale" label="02 · First sale" className="ye" />
            <p className="hand">my first Depop sale!</p>
          </div>
        </div>
      </div>
      <a className="curl" href="#niches" aria-label="Turn the page: My niches" />
      <span className="folio" aria-hidden="true">Nahla Weekly · 02</span>
    </section>
  );
}
