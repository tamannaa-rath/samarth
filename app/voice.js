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

// Listens to one sentence and gives it back as text. Gives "" if it heard nothing.
export function listen(lang) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) return Promise.resolve("");
  stopSpeaking();
  return new Promise((resolve) => {
    const ear = new Recognition();
    ear.lang = lang === "hi" ? "hi-IN" : "en-IN";
    ear.onresult = (event) => resolve(event.results[0][0].transcript);
    ear.onerror = () => resolve("");
    ear.onend = () => resolve("");
    ear.start();
    setTimeout(() => {
      ear.abort(); // give up after 10 seconds, so the button never gets stuck
      resolve("");
    }, 10000);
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
