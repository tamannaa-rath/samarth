// Reads a sentence aloud. The scammer sounds deeper and faster than the helper.
export function speak(text, lang, who = "helper") {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const words = new SpeechSynthesisUtterance(text);
  words.lang = lang === "hi" ? "hi-IN" : "en-IN";
  words.rate = who === "scammer" ? 1.05 : 0.85;
  words.pitch = who === "scammer" ? 0.6 : 1;
  window.speechSynthesis.speak(words);
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

let problem = "quiet";

// Why listening failed: "quiet" (heard nothing), "blocked" (no permission or microphone) or "browser" (can't listen).
export function whyNotHeard() {
  return problem;
}

// Listens to one sentence and gives it back as text. Gives "" if it heard nothing.
export function listen(lang) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  problem = Recognition ? "quiet" : "browser";
  if (!Recognition) return Promise.resolve("");
  stopSpeaking();
  return new Promise((resolve) => {
    let heard = ""; // some browsers never send a final result, so we keep the latest words
    const ear = new Recognition();
    ear.lang = lang === "hi" ? "hi-IN" : "en-IN";
    ear.interimResults = true;
    ear.onresult = (event) => {
      heard = [...event.results].map((result) => result[0].transcript).join(" ").trim();
      if (event.results[event.results.length - 1].isFinal) resolve(heard);
    };
    ear.onerror = (event) => {
      if (["not-allowed", "audio-capture"].includes(event.error)) problem = "blocked";
      if (["network", "service-not-allowed", "language-not-supported"].includes(event.error)) problem = "browser";
      console.warn("Listening stopped:", event.error);
      resolve(heard);
    };
    ear.onend = () => resolve(heard);
    ear.start();
    setTimeout(() => ear.stop(), 9000);
    setTimeout(() => resolve(heard), 10000); // give up, so the button never gets stuck
  });
}

// Plays a ringtone until the function it returns is called.
export function startRinging() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return () => {};
  const audio = new Audio();
  function beep() {
    [0, 0.4].forEach((wait) => {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      volume.gain.value = 0.15;
      tone.frequency.value = 480;
      tone.connect(volume).connect(audio.destination);
      tone.start(audio.currentTime + wait);
      tone.stop(audio.currentTime + wait + 0.3);
    });
  }
  beep();
  const timer = setInterval(beep, 2000);
  return () => {
    clearInterval(timer);
    audio.close();
  };
}
