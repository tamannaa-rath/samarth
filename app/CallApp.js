"use client";

import { useEffect, useRef, useState } from "react";
import { listen, speak, startRinging, stopSpeaking, whyNotHeard } from "./voice";
import { hasSecretNumber, scammerHello, scammerReply } from "./scammer";

export function Ringing({ t, onAnswer, onDecline }) {
  useEffect(() => startRinging(), []);

  return (
    <div className="call">
      <p>{t.incoming}</p>
      <strong className="caller">{t.unknown}</strong>
      <span className="face">👤</span>
      <div className="two">
        <button className="round red" onClick={onDecline}>{t.decline}</button>
        <button className="round green" onClick={onAnswer}>{t.answer}</button>
      </div>
    </div>
  );
}

export function ScamCall({ t, lang, onTake, onCut }) {
  const [lines, setLines] = useState([{ who: "scammer", text: scammerHello(lang) }]);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const onCall = useRef(true); // false once the call is over, so a late reply isn't spoken

  useEffect(() => {
    onCall.current = true;
    speak(scammerHello(lang), lang, "scammer");
    return () => {
      onCall.current = false;
      stopSpeaking();
    };
  }, [lang]);

  async function say(text) {
    if (hasSecretNumber(text)) {
      setNote(t.secret); // the number is not shown, kept or sent anywhere
      speak(t.secret, lang);
      return;
    }
    setNote("");
    setLines((old) => [...old, { who: "me", text }]);
    setBusy(true);
    const reply = await scammerReply(text, lines.length, lang);
    if (!onCall.current) return;
    setBusy(false);
    setLines((old) => [...old, { who: "scammer", text: reply }]);
    speak(reply, lang, "scammer");
  }

  async function talk() {
    setBusy(true);
    const heard = await listen(lang);
    if (!onCall.current) return;
    if (heard) await say(heard);
    else setNote(t.micProblem[whyNotHeard()] || t.notHeard);
    setBusy(false);
  }

  return (
    <div className="payapp">
      <h1 className="bar dark">{t.unknown}</h1>
      <div className="talk" aria-live="polite">
        {lines.slice(-3).map((line, i) => (
          <p key={i} className={"bubble " + line.who}>{line.text}</p>
        ))}
        {note && <p className="demo">{note}</p>}
      </div>
      <div className="choices">
        {t.ask.map((question) => (
          <button key={question} className="choice" disabled={busy} onClick={() => say(question)}>{question}</button>
        ))}
        <button className="choice big" disabled={busy} onClick={talk}>{busy ? t.listening : t.speak}</button>
        <div className="two">
          <button className="choice big" onClick={onTake}>{t.take}</button>
          <button className="choice big" onClick={onCut}>{t.cut}</button>
        </div>
      </div>
    </div>
  );
}
