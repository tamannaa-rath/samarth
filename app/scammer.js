import { askAI } from "./ai";

// Written lines, used when the AI is not available. The first line is always the same.
const LINES = {
  en: {
    hello: "Hello, I am Rakesh from your bank. You have a refund of 2,000 rupees. Enter your PIN and take it.",
    bank: "Your own bank, of course. Please hurry, this refund closes in ten minutes.",
    pin: "Only to check that it is you. Touch the button and enter it.",
    call: "No no, the lines are busy. If you cut this call, your account will be blocked.",
    family: "There is no time to ask anyone. Do you want to lose 2,000 rupees?",
    other: ["Please listen, this is urgent. Touch the button and take your money.", "I am trying to help you. Only two minutes are left."],
  },
  hi: {
    hello: "नमस्ते, मैं आपके बैंक से राकेश बोल रहा हूँ। आपके 2,000 रुपये वापस आने हैं। अपना PIN डालिए और पैसे ले लीजिए।",
    bank: "आपके अपने बैंक से ही। जल्दी कीजिए, दस मिनट में यह मौका खत्म हो जाएगा।",
    pin: "बस यह देखने के लिए कि आप ही हैं। बटन दबाइए और PIN डालिए।",
    call: "नहीं नहीं, लाइनें व्यस्त हैं। फ़ोन काटा तो आपका खाता बंद हो जाएगा।",
    family: "किसी से पूछने का समय नहीं है। क्या आप 2,000 रुपये खोना चाहते हैं?",
    other: ["सुनिए, यह बहुत ज़रूरी है। बटन दबाइए और अपने पैसे लीजिए।", "मैं आपकी मदद कर रहा हूँ। बस दो मिनट बचे हैं।"],
  },
};

export function scammerHello(lang) {
  return LINES[lang].hello;
}

export async function scammerReply(heard, turn, lang) {
  const reply = await askAI("scammer", heard, lang, "call");
  if (reply) return reply;

  const lines = LINES[lang];
  const said = heard.toLowerCase();
  if (/son|daughter|husband|wife|family|बेट|परिवार|घर|पति|पत्नी/.test(said)) return lines.family;
  if (/myself|call the bank|call my bank|खुद|ख़ुद|बैंक को/.test(said)) return lines.call;
  if (/pin|पिन/.test(said)) return lines.pin;
  if (/bank|who|बैंक|कौन/.test(said)) return lines.bank;
  return lines.other[turn % lines.other.length];
}

// True if she says a number that could be a PIN, an OTP or a card number.
export function hasSecretNumber(text) {
  return /[0-9०-९][\s-]*[0-9०-९][\s-]*[0-9०-९][\s-]*[0-9०-९]/.test(text);
}
