import Photo from "../components/Photo.jsx";
import Quiz from "../components/Quiz.jsx";
import { st } from "../lib/st.js";

export default function Play() {
  return (
    <section id="play" className="play">
      <div className="wrap">
        <div className="phead">
          <h2>Come play</h2>
          <span className="hand">take the quiz</span>
          <span className="mono">Panel 4</span>
        </div>
        <div className="board">
          <div className="sheet quizsheet z3 r-1" style={st("grid-column:1/9;grid-row:1/5")}>
            <p className="qmast">The Nahla Quiz</p>
            <Quiz />
          </div>
          <div className="badge teal z4 r10" style={st("grid-column:9/11;grid-row:1/3;max-width:140px;margin-left:30px;font-size:clamp(13px,1.8vw,20px)")}>
            New!
          </div>
          <Photo
            id="quiz-photo"
            alt="Nahla styled for the quiz"
            label="16 · Quiz photo"
            className="dk r5 z2"
            style={st("grid-column:9/13;grid-row:2/5;--ar:3/4;margin-top:20px")}
          />
        </div>
      </div>
      <a className="curl" href="#find" aria-label="Turn the page: Find me" />
      <span className="folio" aria-hidden="true">Nahla Weekly · 05</span>
    </section>
  );
}
