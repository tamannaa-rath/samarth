// Reads a sentence aloud using the voice built into the phone or laptop.
export function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const words = new SpeechSynthesisUtterance(text);
  words.lang = "en-IN";
  words.rate = 0.85;
  window.speechSynthesis.speak(words);
}