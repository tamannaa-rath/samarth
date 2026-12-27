"use client";

import { useEffect, useState } from "react";
import { DialPage, HelplineCall, Quiz } from "./ReportApp";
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
  const [reporting, setReporting] = useState(false); // is she learning to call 1930?
  const [dial, setDial] = useState("");
  const [screen, setScreen] = useState("home");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const t = WORDS[lang || "en"];
  const shop = SHOPS[alone ? 1 : 0];
  const step = getStep(screen, shop, amount, pin, t);
  const inCall = ["ringing", "call", "trap", "fooled", "safe"].includes(screen);

  // What to say out loud right now, and whether to show the ring.
  const quiet = alone && !helped && !reporting;
  let say = step.say;
  if (quiet) say = screen === "home" ? t.alone(shop) : t.yourTurn;
  if (screen === "ringing") say = t.ringing;
  if (screen === "call") say = t.onCall;
  if (screen === "trap") say = t.trap;
  if (screen === "fooled") say = t.fooled;
  if (screen === "safe") say = t.safe;
  let target = quiet || inCall ? null : step.target;

  if (reporting && screen === "home") [say, target] = [t.openPhone, "phone"];
  if (screen === "dial") {
    [say, target] = [t.dial, "keypad"];
    if (dial === "1930") [say, target] = [t.dialReady, "tick"];
    else if (!"1930".startsWith(dial)) say = t.dialWrong;
  }
  if (screen === "helpline") say = t.helpline;
  if (screen === "quiz") say = t.quiz;
  if (screen === "final") say = t.final;
  if (screen === "real") say = t.real;
  const ending = { fooled: t.fooledTitle, safe: t.safeTitle, final: t.finalTitle, real: t.realTitle }[screen];
  const opened = APPS.find((app) => app.id === screen);

  useEffect(() => {
    // The helper stays quiet while the phone rings and the scammer talks.
    if (lang && !["ringing", "call", "helpline"].includes(screen)) speak(say, lang);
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

  function startReport() {
    setReporting(true);
    setDial("");
    go("home");
  }

  // Phone is a dummy app, except when she is learning to report.
  function openApp(id) {
    go(id === "phone" && reporting ? "dial" : id);
  }

  function restart() {
    setAlone(false);
    setReporting(false);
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
      <p className="guide">{ending ? "" : say}</p>
      {!inCall && !ending && screen !== "helpline" && (
        <button className="again" onClick={() => (quiet ? setHelped(true) : speak(say, lang))}>
          {quiet ? t.helpMe : t.again}
        </button>
      )}
      {screen === "trap" && <button className="again" onClick={() => speak(t.trapRead, lang)}>{t.readToMe}</button>}

      <div className="phone">
        {screen === "home" ? (
          <div className="apps">
            {APPS.map((app) => (
              <button key={app.id} className="app" onClick={() => openApp(app.id)}>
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
        ) : screen === "dial" ? (
          <DialPage dial={dial} setDial={setDial} target={target} onCall={() => go("helpline")} />
        ) : screen === "helpline" ? (
          <HelplineCall t={t} lang={lang} onDone={() => go("quiz")} />
        ) : screen === "quiz" ? (
          <Quiz t={t} lang={lang} onRight={() => go("final")} />
        ) : ending ? (
          <div className="opened ending">
            <h1>{ending}</h1>
            <p>{say}</p>
            <button className="again" onClick={() => speak(say, lang)}>{t.again}</button>
            {screen === "real" && <a className="back real" href="tel:1930">{t.realCall}</a>}
            {inCall ? (
              <button className="back" onClick={startReport}>{t.report}</button>
            ) : (
              <button className="back" onClick={restart}>{t.restart}</button>
            )}
          </div>
        ) : (
          <div className="opened">
            <h1>You opened {opened.name}</h1>
            <button className="back" onClick={() => go("home")}>{t.back}</button>
          </div>
        )}
      </div>

      {PAY_SCREENS.includes(screen) && (
        <button className="home-button" onClick={() => go("home")}>{t.home}</button>
      )}
      {screen === "home" && <button className="home-button real" onClick={() => go("real")}>{t.realButton}</button>}
      {["ringing", "call", "trap"].includes(screen) && (
        <button className="home-button" onClick={restart}>{t.stop}</button>
      )}
    </main>
  );
}
