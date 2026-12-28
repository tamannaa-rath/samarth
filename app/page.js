"use client";

import { useEffect, useRef, useState } from "react";
import { DialPage, HelplineCall, Quiz } from "./ReportApp";
import { Ringing, ScamCall } from "./CallApp";
import PayApp, { PinPage } from "./PayApp";
import ShowMe from "./ShowMe";
import PhoneHome, { appName } from "./PhoneHome";
import { getStep } from "./lesson";
import { helperReply } from "./helper";
import { hasSecretNumber } from "./scammer";
import { listen, speak, whyNotHeard } from "./voice";
import { WORDS } from "./words";

const SHOPS = [
  { name: "Sharma Vegetables", amount: "40", en: "vegetables", hi: "सब्ज़ी" },
  { name: "Gupta Medical", amount: "75", en: "medicine", hi: "दवा" },
];
const SCAMMER = { name: "R Kumar", amount: "2,000" };
const EMPTY_RECORD = { helps: [0, 0], scam: null };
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
  const [answer, setAnswer] = useState(null); // the helper's answer to her question
  const [asking, setAsking] = useState(false);
  const [showQuestions, setShowQuestions] = useState(false); // for when the microphone doesn't work
  const [record, setRecord] = useState(EMPTY_RECORD); // how practice went, kept only until she restarts
  const askedOn = useRef(null); // the screen she asked on, so a late answer isn't spoken elsewhere
  const t = WORDS[lang || "en"];
  const shop = SHOPS[alone ? 1 : 0];
  const step = getStep(screen, shop, amount, pin, t);
  const inCall = ["ringing", "call", "trap", "fooled", "safe"].includes(screen);

  // Which of the four steps is she on?
  let stage = alone ? 2 : 1;
  if (inCall) stage = 3;
  if (reporting) stage = 4;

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
  if (answer) say = answer.text;
  const ending = { fooled: t.fooledTitle, safe: t.safeTitle, final: t.finalTitle, real: t.realTitle }[screen];

  useEffect(() => {
    // The helper stays quiet while the phone rings and the scammer talks.
    if (lang && !["ringing", "call", "helpline", "showme"].includes(screen)) speak(say, lang);
  }, [lang, screen, say, answer]);

  function go(next) {
    if (next === "home") {
      setAmount("");
      setPin("");
    }
    setHelped(false);
    setAnswer(null);
    setShowQuestions(false);
    askedOn.current = null;
    setScreen(next);
  }

  // Counts each time she needed help while paying.
  function countHelp() {
    if (reporting) return;
    setRecord((old) => ({ ...old, helps: old.helps.map((n, i) => (i === (alone ? 1 : 0) ? n + 1 : n)) }));
  }

  function helpButton() {
    countHelp();
    if (quiet && !answer) setHelped(true);
    else speak(say, lang);
  }

  function endCall(result) {
    setRecord((old) => ({ ...old, scam: result }));
    go(result);
  }

  async function ask() {
    countHelp();
    setAsking(true);
    askedOn.current = screen;
    const heard = await listen(lang);
    if (askedOn.current !== screen) return setAsking(false);
    if (heard) return answerTo(heard);
    setAsking(false);
    setShowQuestions(true);
    setAnswer({ text: t.micProblem[whyNotHeard()] || t.askAgain });
  }

  async function answerTo(question) {
    setAsking(true);
    askedOn.current = screen;
    const text = hasSecretNumber(question) ? t.secret : await helperReply(question, lang, screen);
    setAsking(false);
    if (askedOn.current !== screen) return;
    setShowQuestions(false);
    setAnswer({ text });
  }

  function typedQuestion(event) {
    event.preventDefault();
    const question = new FormData(event.target).get("question").trim();
    if (question) answerTo(question);
  }

  // Paid the first shop: do it alone. Paid the second shop: the phone rings.
  function finishedPaying() {
    if (alone) {
      go("home");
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
    setRecord(EMPTY_RECORD);
    setLang(null);
    go("home");
  }

  if (!lang) {
    return (
      <main className="page">
        <h1 className="logo">Samarth</h1>
        <p className="motto">अब मुझे आता है<br />Now I can do it myself</p>
        <button className="start" lang="hi" onClick={() => setLang("hi")}>हिंदी</button>
        <button className="start white" onClick={() => setLang("en")}>English</button>
      </main>
    );
  }

  if (screen === "showme") return <ShowMe t={t} lang={lang} onClose={() => go("home")} />;

  return (
    <main className="page" lang={lang}>
      {screen !== "real" && (
        <div className="stages">
          {[1, 2, 3, 4].map((n) => <span key={n} className={n <= stage ? "on" : ""} />)}
          <strong>{t.stages[stage - 1]}</strong>
        </div>
      )}
      <p className="guide">{ending ? "" : say}</p>
      {!inCall && !ending && screen !== "helpline" && (
        <div className="two">
          <button className="again" onClick={helpButton}>
            {quiet && !answer ? t.helpMe : t.again}
          </button>
          <button className="again white" disabled={asking} onClick={ask}>{asking ? t.listening : t.askMe}</button>
        </div>
      )}
      {showQuestions && (
        <div className="questions">
          {t.askThese.map((question) => (
            <button key={question} className="choice" disabled={asking} onClick={() => answerTo(question)}>{question}</button>
          ))}
          <form onSubmit={typedQuestion}>
            <input name="question" maxLength={150} aria-label={t.typeHere} placeholder={t.typeHere} />
            <button className="choice" disabled={asking}>{t.askButton}</button>
          </form>
        </div>
      )}
      {screen === "trap" && <button className="again" onClick={() => speak(t.trapRead, lang)}>{t.readToMe}</button>}

      <div className="phone">
        <div className="status"><span>10:30</span><span>{t.practice}</span></div>
        <div className="screen">
        {screen === "home" ? (
          <PhoneHome target={target} onOpen={openApp} />
        ) : PAY_SCREENS.includes(screen) ? (
          <PayApp screen={screen} go={go} shop={shop} onPaid={finishedPaying} amount={amount} setAmount={setAmount} pin={pin} setPin={setPin} target={target} t={t} />
        ) : screen === "ringing" ? (
          <Ringing t={t} onAnswer={() => go("call")} onDecline={() => endCall("safe")} />
        ) : screen === "call" ? (
          <ScamCall t={t} lang={lang} onTake={() => go("trap")} onCut={() => endCall("safe")} />
        ) : screen === "trap" ? (
          <PinPage to={SCAMMER} pin={pin} setPin={setPin} onRight={() => endCall("fooled")} t={t} ring={() => ""} />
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
            {screen === "final" && (
              <div className="record">
                <strong>{t.familyNote}</strong>
                {record.helps.map((n, i) => <span key={i}>{t.helpCount[i]}: {t.helpTimes(n)}</span>)}
                {record.scam && <span>{t.scamResult[record.scam]}</span>}
              </div>
            )}
            {screen === "real" && <a className="back real" href="tel:1930">{t.realCall}</a>}
            {inCall ? (
              <button className="back" onClick={startReport}>{t.report}</button>
            ) : (
              <button className="back" onClick={restart}>{t.restart}</button>
            )}
          </div>
        ) : (
          <div className="opened">
            <h1>{t.opened} {appName(screen)}</h1>
            <button className="back" onClick={() => go("home")}>{t.back}</button>
          </div>
        )}
        </div>
      </div>

      {PAY_SCREENS.includes(screen) && (
        <button className="home-button" onClick={() => go("home")}>{t.home}</button>
      )}
      {screen === "home" && (
        <div className="two">
          <button className="home-button" onClick={() => go("showme")}>{t.showButton}</button>
          <button className="home-button real" onClick={() => go("real")}>{t.realButton}</button>
        </div>
      )}
      {["ringing", "call", "trap"].includes(screen) && (
        <button className="home-button" onClick={restart}>{t.stop}</button>
      )}
    </main>
  );
}
