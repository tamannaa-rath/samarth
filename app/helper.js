import { askAI } from "./ai";

// Written answers, used when the AI is not available.
const ANSWERS = {
  en: {
    pin: "A PIN is like the key to your house. It opens your money, so only you keep it. You need it to pay, never to get money.",
    qr: "The black and white square is the shop's address for money. It tells the phone whom to pay.",
    upi: "UPI sends money from your bank to another person's bank, using your phone. It is like handing over cash.",
    fraud: "If someone cheats you, cut the call and ring 1930. Do it quickly.",
    otp: "An OTP is a one-time secret number that comes in a message. Never read it out to anyone who calls you.",
    mistake: "Don't worry. Touch Back or Home and start again. Nothing here is real, so you can't lose money.",
    balance: "Your balance is how much money is in your bank. The app asks for your PIN to show it.",
    other: "I can't answer that one just now. Ask me about the PIN, the OTP, the shop's square, or what to do if you make a mistake.",
  },
  hi: {
    pin: "PIN आपके घर की चाबी जैसा है। इससे आपके पैसे खुलते हैं, इसलिए यह सिर्फ़ आपके पास रहे। यह पैसे देने के लिए लगता है, पाने के लिए कभी नहीं।",
    qr: "काला-सफ़ेद चौकोर निशान दुकान का पता है। इससे फ़ोन को पता चलता है कि पैसे किसे देने हैं।",
    upi: "UPI से आपके बैंक के पैसे फ़ोन से दूसरे के बैंक में जाते हैं। जैसे हाथ से नक़द देना।",
    fraud: "कोई ठग ले, तो फ़ोन काटिए और 1930 पर फ़ोन कीजिए। देर मत कीजिए।",
    otp: "OTP एक बार काम आने वाला गुप्त नंबर है, जो मैसेज में आता है। फ़ोन करने वाले को इसे कभी मत बताइए।",
    mistake: "चिंता मत कीजिए। वापस या होम दबाकर फिर से शुरू कीजिए। यहाँ कुछ असली नहीं है, पैसे नहीं जाएँगे।",
    balance: "बैलेंस मतलब आपके बैंक में कितने पैसे हैं। इसे देखने के लिए ऐप PIN माँगता है।",
    other: "इसका जवाब अभी नहीं दे पाऊँगा। PIN, OTP, दुकान के चौकोर निशान, या ग़लती होने पर क्या करें, यह पूछिए।",
  },
};

export async function helperReply(heard, lang, screen) {
  const reply = await askAI("helper", heard, lang, screen);
  if (reply) return reply;

  const answers = ANSWERS[lang];
  const said = heard.toLowerCase();
  if (/fraud|scam|cheat|1930|ठग|धोख|फ्रॉड/.test(said)) return answers.fraud;
  if (/otp|ओटीपी/.test(said)) return answers.otp;
  if (/mistake|wrong|break|गलती|ग़लती|गलत|ग़लत|बिगड़/.test(said)) return answers.mistake;
  if (/balance|बैलेंस/.test(said)) return answers.balance;
  if (/pin|पिन/.test(said)) return answers.pin;
  if (/qr|square|scan|क्यूआर|चौकोर|स्कैन/.test(said)) return answers.qr;
  if (/upi|यूपीआई/.test(said)) return answers.upi;
  return answers.other;
}
