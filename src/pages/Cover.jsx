import Photo from "../components/Photo.jsx";
import { st } from "../lib/st.js";

export default function Cover() {
  return (
    <header className="cover">
      <div className="wrap">
        <h1>Nahla</h1>
        <div className="issueline mono">
          <span>Issue 01</span>
          <span>Fall 2026</span>
          <span>Fashion · Archive · Resale</span>
          <span>Free</span>
        </div>
        <div className="teasers">
          <p><span>Inside</span>Her sketchbook</p>
          <p><span>Plus</span>The Depop shop</p>
          <p><span>Take the</span>Style quiz</p>
        </div>
        <div className="board" style={{ marginTop: 22 }}>
          <Photo
            id="cover-portrait"
            alt="Portrait of Nahla"
            label="01 · Cover portrait"
            className="z2"
            style={st("grid-column:4/10;grid-row:1/9;--ar:3/4;border-width:8px")}
          />
          <span className="tape r-3" aria-hidden="true" style={st("grid-column:4/6;grid-row:1;top:-6px;left:-14px")} />

          <div className="sheet z4 r-2" style={st("grid-column:1/6;grid-row:2/5")}>
            <p className="cl">From College of Alameda to <em>Depop</em><small>how one closet became a shop</small></p>
          </div>

          <div className="sheet ink z4 r2" style={st("grid-column:1/5;grid-row:5/7")}>
            <p className="cl inv">10 ways to style one thrift find</p>
          </div>
          <div className="badge teal z5 r-5" style={st("grid-column:2/4;grid-row:7/9;max-width:130px;font-size:clamp(11px,1.8vw,18px)")}>
            Free quiz inside
          </div>

          <div className="badge z5 r10" style={st("grid-column:9/12;grid-row:1/3;max-width:150px;font-size:clamp(13px,2vw,22px)")}>
            Debut issue!
          </div>
          <div className="sheet z4 r3" style={st("grid-column:9/13;grid-row:3/6")}>
            <p className="cl">The archive <em>edit</em><small>vintage pieces with a story</small></p>
            <a className="btn" href="#play">What's your style era?</a>
          </div>
          <div className="polaroid z4 r7" style={st("grid-column:10/13;grid-row:6/9")}>
            <Photo id="first-depop-sale" alt="Nahla's first Depop sale" label="02 · First sale" className="pk" />
            <p className="hand">first sale!</p>
          </div>
          <div className="barcode z4 r-2" aria-hidden="true" style={st("grid-column:7/9;grid-row:8/9;max-width:140px;align-self:end")}>
            <i /><span>0 26 NAHLA</span>
          </div>
        </div>
      </div>
    </header>
  );
}
