import Photo from "../components/Photo.jsx";
import { linkProps } from "../lib/links.js";
import { st } from "../lib/st.js";

export default function Ad() {
  return (
    <section id="ad" className="ad">
      <div className="wrap">
        <div className="board">
          <div className="z3" style={st("grid-column:1/7;grid-row:1/4")}>
            <p className="mono">Advertisement · Panel 6</p>
            <h2>Nahla<br />No. 1</h2>
            <p className="tagline">The new scent of second-hand</p>
            <p className="fine">
              Notes of vintage denim, fresh tissue paper and a really good thrift find. Not an actual perfume. Results may include a full closet.
            </p>
            <a className="btn" {...linkProps("depop")}>Shop her closet</a>
          </div>
          <Photo
            id="ad-1"
            alt="Ad image of Nahla's styling"
            label="18 · Ad image"
            className="r-3 z2"
            style={st("grid-column:7/10;grid-row:1/4;--ar:3/4")}
          />
          <Photo
            id="ad-2"
            alt="Second ad image"
            label="19 · Ad image"
            className="pk r3 z2"
            style={st("grid-column:10/13;grid-row:2/5;--ar:4/5")}
          />
          <div className="bottle z5" style={st("grid-column:8/11;grid-row:2/5;margin-top:30px")} aria-hidden="true">
            <div className="c" />
            <div className="g"><div className="lab">Nahla<small>EAU DE CLOSET</small></div></div>
          </div>
        </div>
      </div>
      <span className="folio" aria-hidden="true">Nahla Weekly · 07</span>
    </section>
  );
}
