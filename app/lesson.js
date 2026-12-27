// For each screen: what the helper says, and which button gets the ring.
// "t" is the list of words in the language she chose.
export function getStep(screen, shop, amount, pin, t) {
  switch (screen) {
    case "home":
      return { say: t.buy(shop), target: "pay" };
    case "pay":
      return { say: t.pay, target: "scan" };
    case "scan":
      return { say: t.scan, target: "qr" };
    case "amount":
      if (amount === shop.amount) return { say: t.amountRight(shop), target: "tick" };
      if (!shop.amount.startsWith(amount)) return { say: t.amountWrong(shop), target: "keypad" };
      return { say: t.amount(shop), target: "keypad" };
    case "pin":
      if (pin.length === 4) return { say: t.pinReady, target: "tick" };
      return { say: t.pin, target: "keypad" };
    case "paid":
      return { say: t.paid, target: "done" };
    default:
      return { say: t.lost, target: null };
  }
}
