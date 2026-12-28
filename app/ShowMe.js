"use client";

import { useEffect, useRef, useState } from "react";
import { asksForSecret, choose } from "./pointer";
import { readPicture } from "./reader";
import { hasSecretNumber } from "./scammer";
import { listen, speak, stopSpeaking, whyNotHeard } from "./voice";

// Points at a button on a picture of a real screen or form.
export default function ShowMe({ t, lang, onClose }) {
  const [picture, setPicture] = useState(null);
  const [items, setItems] = useState(null); // the words found in the picture
  const [found, setFound] = useState(null);
  const [message, setMessage] = useState(t.showStart);
  const [busy, setBusy] = useState(false);
  const turn = useRef(0); // goes up with each new picture, so old answers are ignored
  const ring = useRef(null);

  useEffect(() => {
    speak(message, lang);
    return stopSpeaking;
  }, [message, lang]);

  useEffect(() => () => void (turn.current = -1), []);
  useEffect(() => () => void (picture && URL.revokeObjectURL(picture)), [picture]);
  useEffect(() => {
    ring.current?.scrollIntoView({ block: "center" });
  }, [found]);

  async function open(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    const mine = ++turn.current;
    setPicture(URL.createObjectURL(file));
    setItems(null);
    setFound(null);
    setMessage(t.showReading);
    setBusy(true);
    let words = [];
    let allText = "";
    try {
      ({ items: words, allText } = await readPicture(file));
    } catch (error) {
      console.error("Could not read the picture:", error);
    }
    if (turn.current !== mine) return;
    setBusy(false);
    if (words.length === 0) setMessage(t.showNoWords);
    else if (asksForSecret(allText)) setMessage(t.showSecret);
    else {
      setItems(words);
      setMessage(t.showAsk);
    }
  }

  async function find(wish) {
    const mine = turn.current;
    setFound(null);
    if (hasSecretNumber(wish)) return setMessage(t.secret);
    setBusy(true);
    setMessage(t.showLooking);
    const item = await choose(wish, items, lang);
    if (turn.current !== mine) return;
    setBusy(false);
    setFound(item);
    // Before a payment, she must check who gets the money.
    const paying = item && /pay|send|transfer|proceed|भुगतान|भेज/i.test(item.text);
    setMessage(item ? t.showFound(item.text) + (paying ? " " + t.showCheck : "") : t.showNotSure);
  }

  async function talk() {
    const mine = turn.current;
    setBusy(true);
    const wish = await listen(lang);
    if (turn.current !== mine) return;
    setBusy(false);
    if (wish) find(wish);
    else setMessage(t.micProblem[whyNotHeard()] || t.showNotHeard);
  }

  return (
    <main className="page show" lang={lang}>
      <p className="guide" aria-live="polite">{message}</p>
      <button className="again" onClick={() => speak(message, lang)}>{t.again}</button>

      <div className="photo-box">
        {picture ? (
          <div className="photo">
            <img src={picture} alt="" />
            {found && (
              <span
                ref={ring}
                className="photo-ring"
                style={{ left: found.left + "%", top: found.top + "%", width: found.width + "%", height: found.height + "%" }}
              />
            )}
          </div>
        ) : (
          <p className="photo-tip">{t.showPrivacy}</p>
        )}
      </div>

      {items && (
        <>
          <div className="wishes">
            {t.showWishes.map((wish) => (
              <button key={wish} className="choice" disabled={busy} onClick={() => find(wish)}>{wish}</button>
            ))}
          </div>
          <button className="again white" disabled={busy} onClick={talk}>{t.speak}</button>
        </>
      )}
      <div className="two">
        <label className="home-button pick">
          {picture ? t.showAnother : t.showPick}
          <input type="file" accept="image/*" onChange={open} />
        </label>
        <button className="home-button" onClick={onClose}>{t.back}</button>
      </div>
    </main>
  );
}
