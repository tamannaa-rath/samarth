"use client";

import { useEffect, useState } from "react";
import PayApp from "./PayApp";
import { getStep } from "./lesson";
import { speak } from "./voice";

const APPS = [
  { id: "pay", name: "UPI Pay", icon: "₹", color: "#2F4BC7" },
  { id: "chat", name: "Chat", icon: "💬", color: "#23804F" },
  { id: "phone", name: "Phone", icon: "📞", color: "#A9E0B4" },
  { id: "photos", name: "Photos", icon: "🌄", color: "#FFFFFF" },
];

const SHOP = { name: "Sharma Vegetables", amount: "40" };
const PAY_SCREENS = ["pay", "scan", "amount", "pin", "paid"];

export default function Home() {
  const [started, setStarted] = useState(false);
  const [screen, setScreen] = useState("home");
  const [amount, setAmount] = useState("");
  const [pin, setPin] = useState("");
  const step = getStep(screen, SHOP, amount, pin);
  const openApp = APPS.find((app) => app.id === screen);

  useEffect(() => {
    if (started) speak(step.say);
  }, [started, step.say]);

  function go(next) {
    if (next === "home") {
      setAmount("");
      setPin("");
    }
    setScreen(next);
  }

  if (!started) {
    return (
      <main className="page">
        <button className="start" onClick={() => setStarted(true)}>👆<br />Touch to begin</button>
      </main>
    );
  }
  
  return (
    <main className="page">
      <p className="guide">{step.say}</p>
      <button className="again" onClick={() => speak(step.say)}>🔊 Say it again</button>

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
          <PayApp target={step.target} screen={screen} go={go} shop={SHOP} amount={amount} setAmount={setAmount} pin={pin} setPin={setPin} />
        ) : (
          <div className="opened">
            <h1>You opened {openApp.name}</h1>
            <button className="back" onClick={() => setScreen("home")}>Back</button>
          </div>
        )}
      </div>
      {PAY_SCREENS.includes(screen) && (
        <button className="home-button" onClick={() => go("home")}>Home</button>
      )}
    </main>
  );
}