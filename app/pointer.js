import { askAI } from "./ai";

// A page that asks for a secret number. We never point on these pages.
const SECRET = /\b(upi pin|m-?pin|pin|otp|one[- ]time password|cvv|password|passcode)\b|पिन|ओटीपी|पासवर्ड/i;

export function asksForSecret(text) {
  return SECRET.test(text);
}

// Hides long numbers, such as phone, account and card numbers.
export function hideNumbers(text) {
  return text.replace(/[0-9०-९](?:[\s-]*[0-9०-९]){3,}/g, "####");
}

// Used when the AI is not available: what she might say, and the button words that fit it.
const WISHES = [
  { said: ["bill", "बिल"], buttons: ["fetch", "view", "pay", "proceed", "देखें", "भरें", "भुगतान"] },
  { said: ["pay", "payment", "money", "पैसे", "पैसा", "भुगतान"], buttons: ["pay", "proceed", "भुगतान"] },
  { said: ["scan", "qr", "स्कैन"], buttons: ["scan", "स्कैन"] },
  { said: ["photo", "picture", "फोटो", "फ़ोटो", "तस्वीर"], buttons: ["gallery", "photos", "गैलरी"] },
  { said: ["recharge", "रिचार्ज"], buttons: ["recharge", "रिचार्ज"] },
  { said: ["ticket", "टिकट"], buttons: ["book", "बुक"] },
  { said: ["balance", "बैलेंस"], buttons: ["balance", "बैलेंस"] },
  { said: ["search", "find", "खोज", "ढूँढ"], buttons: ["search", "खोजें"] },
  { said: ["next", "continue", "आगे"], buttons: ["next", "continue", "proceed", "submit", "आगे", "जारी"] },
];

function wordsOf(text) {
  return text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) || [];
}

export function matchWords(wish, items) {
  const said = wordsOf(wish);
  const fits = new Set(WISHES.filter((w) => w.said.some((word) => said.includes(word))).flatMap((w) => w.buttons));
  const found = items.filter((item) => {
    const words = wordsOf(item.text);
    const isTitle = item.top < 10; // the top of a page is its name, not a button
    return !isTitle && words.length <= 4 && words.some((word) => fits.has(word));
  });
  // More than one answer means we don't really know, so point at nothing.
  return found.length === 1 ? found[0] : null;
}

// Chooses which words she should touch. Gives null if nothing fits: no ring is better than a wrong ring.
export async function choose(wish, items, lang) {
  const list = items.slice(0, 80);
  const lines = list.map((item) => hideNumbers(item.text).slice(0, 40));
  const reply = await askAI("pointer", wish, lang, "photo", lines);
  if (reply) return list[Number(reply) - 1] || null;
  return matchWords(wish, list);
}
