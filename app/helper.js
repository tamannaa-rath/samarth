import { askAI } from "./ai";

// Written answers, used when the AI is not available.
const ANSWERS = {
  en: {
    pin: "A PIN is like the key to your house. It opens your money, so only you keep it. You need it to pay, never to get money.",
    qr: "The black and white square is the shop's address for money. It tells the phone whom to pay.",
    upi: "UPI sends money from your bank to another person's bank, using your phone. It is like handing over cash.",
    fraud: "If someone cheats you, cut the call and ring 1930. Do it quickly.",
    other: "I am not sure about that. Please ask your bank or your family. You can't break anything here, so carry on.",
  },
  hi: {
    pin: "PIN आपके घर की चाबी जैसा है। इससे आपके पैसे खुलते हैं, इसलिए यह सिर्फ़ आपके पास रहे। यह पैसे देने के लिए लगता है, पाने के लिए कभी नहीं।",
    qr: "काला-सफ़ेद चौकोर निशान दुकान का पता है। इससे फ़ोन को पता चलता है कि पैसे किसे देने हैं।",
    upi: "UPI से आपके बैंक के पैसे फ़ोन से दूसरे के बैंक में जाते हैं। जैसे हाथ से नक़द देना।",
    fraud: "कोई ठग ले, तो फ़ोन काटिए और 1930 पर फ़ोन कीजिए। देर मत कीजिए।",
    other: "यह मुझे ठीक से नहीं पता। अपने बैंक या घरवालों से पूछ लीजिए। यहाँ कुछ नहीं बिगड़ेगा, आगे बढ़िए।",
  },
};

export async function helperReply(heard, lang, screen) {
  const reply = await askAI("helper", heard, lang, screen);
  if (reply) return reply;

  const answers = ANSWERS[lang];
  const said = heard.toLowerCase();
  if (/fraud|scam|cheat|1930|ठग|धोख|फ्रॉड/.test(said)) return answers.fraud;
  if (/pin|पिन/.test(said)) return answers.pin;
  if (/qr|square|scan|क्यूआर|चौकोर|स्कैन/.test(said)) return answers.qr;
  if (/upi|यूपीआई/.test(said)) return answers.upi;
  return answers.other;
}
