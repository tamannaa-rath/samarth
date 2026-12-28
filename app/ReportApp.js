"use client";

import { useEffect, useState } from "react";
import { Keypad } from "./PayApp";
import { listen, speak, stopSpeaking, whyNotHeard } from "./voice";

export function DialPage({ dial, setDial, target, onCall }) {
  const ring = (name) => (target === name ? " ring" : "");
  return (
    <div className="payapp">
      <h1 className="bar dark">Phone</h1>
      <div className="middle"><span className="money">{dial || "–"}</span></div>
      <Keypad value={dial} setValue={setDial} max={6} ring={ring} onDone={() => dial === "1930" && onCall()} />
    </div>
  );
}

// A pretend helpline. It never calls the real 1930.
export function HelplineCall({ t, lang, onDone }) {
  const [turn, setTurn] = useState(0);
  const [busy, setBusy] = useState(false);
  const question = t.questions[turn];

  useEffect(() => {
    speak(question.ask, lang);
    return stopSpeaking;
  }, [question, lang]);

  function next() {
    if (turn + 1 < t.questions.length) setTurn(turn + 1);
    else onDone();
  }

  async function talk() {
    setBusy(true);
    const heard = await listen(lang);
    setBusy(false);
    if (heard) next();
    else speak(t.micProblem[whyNotHeard()] || t.notHeard, lang);
  }

  return (
    <div className="payapp">
      <h1 className="bar dark">{t.helpline}</h1>
      <div className="talk" aria-live="polite"><p className="bubble scammer">{question.ask}</p></div>
      <div className="choices">
        <button className="choice" disabled={busy} onClick={next}>{question.answer}</button>
        <button className="choice big" disabled={busy} onClick={talk}>{busy ? t.listening : t.speak}</button>
      </div>
    </div>
  );
}

export function Quiz({ t, lang, onRight }) {
  const [wrong, setWrong] = useState(false);

  function choose(i) {
    if (i === 1) return onRight();
    setWrong(true);
    speak(t.quizWrong, lang);
  }

  return (
    <div className="opened ending">
      {t.quizChoices.map((choice, i) => (
        <button key={choice} className="choice big" onClick={() => choose(i)}>{i + 1}. {choice}</button>
      ))}
      {wrong && <p>{t.quizWrong}</p>}
    </div>
  );
}
