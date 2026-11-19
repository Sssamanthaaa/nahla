import { useState } from "react";
import { linkProps } from "../lib/links.js";

const QUESTIONS = [
  { q: "Pick a going-out top", o: [["Butterfly halter", "y2k"], ["Band tee, cut up", "grunge"], ["Silk slip cami", "90s"], ["Puff-sleeve blouse", "70s"]] },
  { q: "Your must-have accessory", o: [["Tinted sunnies", "y2k"], ["Chunky boots", "grunge"], ["Claw clip", "90s"], ["Big hoop earrings", "70s"]] },
  { q: "Saturday plan", o: [["Mall run and a smoothie", "y2k"], ["Record store dig", "grunge"], ["Coffee and a bookstore", "90s"], ["Flea market", "70s"]] },
  { q: "Pick a color", o: [["Hot pink", "y2k"], ["Washed black", "grunge"], ["Oatmeal", "90s"], ["Burnt orange", "70s"]] },
  { q: "Best thrift find", o: [["Rhinestone baby tee", "y2k"], ["Vintage band tee", "grunge"], ["Silk slip dress", "90s"], ["Suede fringe jacket", "70s"]] },
];

const RESULTS = {
  y2k: ["Y2K it girl", "Low-rise, logos and lip gloss. You dress like the cover of a 2003 teen magazine.", "Low-rise denim, baby tees, tinted sunnies, a tiny glossy bag"],
  grunge: ["Thrift grunge", "Layers, flannel and boots with history. Your best pieces come from the bottom of the bin.", "Flannel, band tees, chunky boots, a beat-up leather jacket"],
  "90s": ["90s minimalist", "Slip dresses, neutrals and one perfect claw clip. Quiet, clean and always put together.", "Slip dresses, oatmeal knits, claw clips, a clean tote"],
  "70s": ["70s free spirit", "Flares, suede and big jewelry. You find the best vintage at the flea market.", "Flared denim, suede, big hoops, a fringe jacket"],
};

export default function Quiz() {
  const [answers, setAnswers] = useState([]);
  const step = answers.length;
  const done = step >= QUESTIONS.length;

  let result = null;
  if (done) {
    const tally = {};
    answers.forEach((k) => {
      tally[k] = (tally[k] || 0) + 1;
    });
    const top = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0];
    result = RESULTS[top];
  }

  return (
    <>
      <div className="qprog" id="qprog" aria-hidden="true">
        {QUESTIONS.map((_, i) => (
          <i key={i} className={i <= step ? "on" : ""} />
        ))}
      </div>
      <div id="qbox" aria-live="polite">
        {!done ? (
          <>
            <p className="mono muted" style={{ marginBottom: 10 }}>
              Question {step + 1} of {QUESTIONS.length}
            </p>
            <p className="qq">{QUESTIONS[step].q}</p>
            <div className="qopts">
              {QUESTIONS[step].o.map(([label, era], j) => (
                <button
                  key={label}
                  type="button"
                  className="qopt"
                  id={`q${step}-${j}`}
                  aria-pressed="false"
                  onClick={() => setAnswers([...answers, era])}
                >
                  {label}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="qresult">
            <p className="mono muted">Your style era</p>
            <p className="r">{result[0]}</p>
            <p>{result[1]}</p>
            <p className="tips">
              <span className="mono">Look for</span>
              {result[2]}
            </p>
            <div className="qactions">
              <a className="btn" {...linkProps("depop")}>
                Shop her closet
              </a>
              <button type="button" className="btn ghost" id="retake" onClick={() => setAnswers([])}>
                Retake quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
