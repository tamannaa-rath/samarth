"use client";

import { useEffect, useState } from "react";
import { Ringing, ScamCall } from "./CallApp";
import PayApp, { PinPage } from "./PayApp";
import { getStep } from "./lesson";
import { speak } from "./voice";
import { WORDS } from "./words";

const APPS = [
  { id: "pay", name: "UPI Pay", icon: "₹", color: "#2F4BC7" },
  { id: "chat", name: "Chat", icon: "💬", color: "#23804F" },
  { id: "phone", name: "Phone", icon: "📞", color: "#A9E0B4" },
  { id: "photos", name: "Photos", icon: "🌄", color: "#FFFFFF" },
];

const SHOPS = [
  { name: "Sharma Vegetables", amount: "40", en: "vegetables", hi: "सब्ज़ी" },
  { name: "Gupta Medical", amount: "75", en: "medicine", hi: "दवा" },
];
const SCAMMER = { name: "R Kumar", amount: "2,000" };
const PAY_SCREENS = ["pay", "scan", "amount", "pin", "paid"];

export default function Home() {
  const [lang, setLang] = useState(null);
  const [alone, setAlone] = useState(false); // is she paying without the ring?
  const [helped, setHelped] = useState(false); // did she ask for help on this screen?
  const [screen, setScreen] = useState("home");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const t = WORDS[lang || "en"];
  const shop = SHOPS[alone ? 1 : 0];
  const step = getStep(screen, shop, amount, pin, t);
  const inCall = ["ringing", "call", "trap", "fooled", "safe"].includes(screen);

  // What to say out loud right now, and whether to show the ring.
  const quiet = alone && !helped;
  let say = step.say;
  if (quiet) say = screen === "home" ? t.alone(shop) : t.yourTurn;
  if (screen === "ringing") say = t.ringing;
  if (screen === "call") say = t.onCall;
  if (screen === "trap") say = t.trap;
  if (screen === "fooled") say = t.fooled;
  if (screen === "safe") say = t.safe;
  const target = quiet || inCall ? null : step.target;
  const openApp = APPS.find((app) => app.id === screen);

  useEffect(() => {
    // The helper stays quiet while the phone rings and the scammer talks.
    if (lang && screen !== "ringing" && screen !== "call") speak(say, lang);
  }, [lang, screen, say]);

  function go(next) {
    if (next === "home") {
      setAmount("");
      setPin("");
    }
    setHelped(false);
    setScreen(next);
  }

  // Paid the first shop: do it alone. Paid the second shop: the phone rings.
  function finishedPaying() {
    if (alone) {
      setAmount("");
      setPin("");
      setScreen("ringing");
    } else {
      setAlone(true);
      go("home");
    }
  }

  function restart() {
    setAlone(false);
    setLang(null);
    go("home");
  }

  if (!lang) {
    return (
      <main className="page">
        <h1 className="logo">Samarth</h1>
        <button className="start" onClick={() => setLang("hi")}>हिंदी</button>
        <button className="start white" onClick={() => setLang("en")}>English</button>
      </main>
    );
  }

  return (
    <main className="page" lang={lang}>
      <p className="guide">{inCall && screen !== "ringing" && screen !== "call" && screen !== "trap" ? "" : say}</p>
      {!inCall && (
        <button className="again" onClick={() => (quiet ? setHelped(true) : speak(say, lang))}>
          {quiet ? t.helpMe : t.again}
        </button>
      )}
      {screen === "trap" && <button className="again" onClick={() => speak(t.trapRead, lang)}>{t.readToMe}</button>}

      <div className="phone">
        {screen === "home" ? (
          <div className="apps">
            {APPS.map((app) => (
              <button key={app.id} className="app" onClick={() => go(app.id)}>
                <span className={"icon" + (target === app.id ? " ring" : "")} style={{ background: app.color }}>{app.icon}</span>
                {app.name}
              </button>
            ))}
          </div>
        ) : PAY_SCREENS.includes(screen) ? (
          <PayApp screen={screen} go={go} shop={shop} onPaid={finishedPaying} amount={amount} setAmount={setAmount} pin={pin} setPin={setPin} target={target} t={t} />
        ) : screen === "ringing" ? (
          <Ringing t={t} onAnswer={() => go("call")} onDecline={() => go("safe")} />
        ) : screen === "call" ? (
          <ScamCall t={t} lang={lang} onTake={() => go("trap")} onCut={() => go("safe")} />
        ) : screen === "trap" ? (
          <PinPage to={SCAMMER} pin={pin} setPin={setPin} onRight={() => go("fooled")} t={t} ring={() => ""} />
        ) : screen === "fooled" || screen === "safe" ? (
          <div className="opened ending">
            <h1>{screen === "safe" ? t.safeTitle : t.fooledTitle}</h1>
            <p>{say}</p>
            <button className="again" onClick={() => speak(say, lang)}>{t.again}</button>
            <button className="back" onClick={restart}>{t.restart}</button>
          </div>
        ) : (
          <div className="opened">
            <h1>You opened {openApp.name}</h1>
            <button className="back" onClick={() => go("home")}>{t.back}</button>
          </div>
        )}
      </div>

      {PAY_SCREENS.includes(screen) && (
        <button className="home-button" onClick={() => go("home")}>{t.home}</button>
      )}
      {["ringing", "call", "trap"].includes(screen) && (
        <button className="home-button" onClick={restart}>{t.stop}</button>
      )}
    </main>
  );
}
