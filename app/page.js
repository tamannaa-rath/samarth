"use client";

import { useEffect, useState } from "react";
import PayApp from "./PayApp";
import { getStep } from "./lesson";
import { speak } from "./voice";
import { WORDS } from "./words";

const APPS = [
  { id: "pay", name: "UPI Pay", icon: "₹", color: "#2F4BC7" },
  { id: "chat", name: "Chat", icon: "💬", color: "#23804F" },
  { id: "phone", name: "Phone", icon: "📞", color: "#A9E0B4" },
  { id: "photos", name: "Photos", icon: "🌄", color: "#FFFFFF" },
];

const SHOP = { name: "Sharma Vegetables", amount: "40", en: "vegetables", hi: "सब्ज़ी" };
const PAY_SCREENS = ["pay", "scan", "amount", "pin", "paid"];

export default function Home() {
  const [lang, setLang] = useState(null);
  const [screen, setScreen] = useState("home");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const t = WORDS[lang || "en"];
  const step = getStep(screen, SHOP, amount, pin, t);
  const openApp = APPS.find((app) => app.id === screen);

  useEffect(() => {
    if (lang) speak(step.say, lang);
  }, [lang, step.say]);

  function go(next) {
    if (next === "home") {
      setAmount("");
      setPin("");
    }
    setScreen(next);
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
      <p className="guide">{step.say}</p>
      <button className="again" onClick={() => speak(step.say, lang)}>{t.again}</button>

      <div className="phone">
        {screen === "home" ? (
          <div className="apps">
            {APPS.map((app) => (
              <button key={app.id} className="app" onClick={() => setScreen(app.id)}>
                <span className={"icon" + (step.target === app.id ? " ring" : "")} style={{ background: app.color }}>{app.icon}</span>
                {app.name}
              </button>
            ))}
          </div>
        ) : PAY_SCREENS.includes(screen) ? (
          <PayApp screen={screen} go={go} shop={SHOP} amount={amount} setAmount={setAmount} pin={pin} setPin={setPin} target={step.target} t={t} />
        ) : (
          <div className="opened">
            <h1>You opened {openApp.name}</h1>
            <button className="back" onClick={() => setScreen("home")}>{t.back}</button>
          </div>
        )}
      </div>

      {PAY_SCREENS.includes(screen) && (
        <button className="home-button" onClick={() => go("home")}>{t.home}</button>
      )}
    </main>
  );
}
