"use client";

import { useState } from "react";

const APPS = [
  { id: "pay", name: "UPI Pay", icon: "₹", color: "#2F4BC7" },
  { id: "chat", name: "Chat", icon: "💬", color: "#23804F" },
  { id: "phone", name: "Phone", icon: "📞", color: "#A9E0B4" },
  { id: "photos", name: "Photos", icon: "🌄", color: "#FFFFFF" },
];

export default function Home() {
  const [screen, setScreen] = useState("home");
  const openApp = APPS.find((app) => app.id === screen);

  return (
    <main className="page">
      <p className="guide">Touch any picture. You can't break anything.</p>

      <div className="phone">
        {screen === "home" ? (
          <div className="apps">
            {APPS.map((app) => (
              <button key={app.id} className="app" onClick={() => setScreen(app.id)}>
                <span className="icon" style={{ background: app.color }}>{app.icon}</span>
                {app.name}
              </button>
            ))}
          </div>
        ) : (
          <div className="opened">
            <h1>You opened {openApp.name}</h1>
            <button className="back" onClick={() => setScreen("home")}>Back</button>
          </div>
        )}
      </div>
    </main>
  );
}