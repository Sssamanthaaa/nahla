import Photo from "../components/Photo.jsx";
import { st } from "../lib/st.js";
import { t } from "../lib/text.js";

export default function Niches() {
  return (
    <section id="niches" className="niches">
      <div className="wrap">
        <div className="phead">
          <h2>My niches</h2>
          <span className="hand">what's inside</span>
          <span className="mono">Panel 2</span>
        </div>
        <div className="board">
          <article className="sheet niche r-3" style={st("grid-column:1/4;grid-row:1/3")}>
            <Photo id="niche-fashion" alt="A fashion look styled by Nahla" label="04 · Fashion" style={st("--ar:4/3")} />
            <span className="bignum" aria-hidden="true">10</span>
            <h3>Fashion <em>looks</em></h3>
            <p>{t("niches.fashion", "Styling, outfits and the looks right now.")}</p>
          </article>
          <article className="sheet teal niche r2" style={st("grid-column:4/7;grid-row:1/3;margin-top:36px")}>
            <Photo id="niche-archives" alt="A vintage or archive piece" label="05 · Archives" className="tl" style={st("--ar:1/1")} />
            <h3>What you should <em>know</em> about archives</h3>
            <p>{t("niches.archives", "Vintage and designer pieces with a story behind them.")}</p>
          </article>
          <article className="sheet lined niche r-1" style={st("grid-column:7/10;grid-row:1/3;margin-top:8px")}>
            <Photo id="niche-reselling" alt="Items ready to resell on Depop" label="06 · Reselling" className="dk" style={st("--ar:4/5")} />
            <span className="stamp">Sold!</span>
            <h3>Reselling, <em>explained</em></h3>
            <p>{t("niches.reselling", "Sourcing, pricing and flipping finds on Depop.")}</p>
          </article>
          <article className="sheet pink niche pinksheet r3" style={st("grid-column:10/13;grid-row:1/3;margin-top:46px")}>
            <Photo id="niche-lifestyle" alt="Everyday life and favorite places" label="07 · Lifestyle" style={st("--ar:3/4")} />
            <h3>Lifestyle <em style={{ color: "var(--ink)" }}>notes</em></h3>
            <p>{t("niches.lifestyle", "Everyday life, favorite places and what inspires her.")}</p>
          </article>
        </div>
      </div>
      <a className="curl" href="#skills" aria-label="Turn the page: Skill set" />
      <span className="folio" aria-hidden="true">Nahla Weekly · 03</span>
    </section>
  );
}
