// For each screen: what the helper says, and which button gets the ring.
export function getStep(screen, shop, amount, pin) {
  switch (screen) {
    case "home":
      return { say: `You bought vegetables for ₹${shop.amount}. Touch the blue picture with the rupee sign.`, target: "pay" };
    case "pay":
      return { say: "Touch the first box, on the left. It scans the shop's code.", target: "scan" };
    case "scan":
      return { say: "This black and white square belongs to the shop. Touch it.", target: "qr" };
    case "amount":
      if (amount === shop.amount) return { say: "₹40 is right. Touch the blue tick at the bottom.", target: "tick" };
      if (!shop.amount.startsWith(amount)) return { say: "That is not 40. Touch the bottom left button to erase.", target: "keypad" };
      return { say: `This is ${shop.name}. Press 4, then 0.`, target: "keypad" };
    case "pin":
      if (pin.length === 4) return { say: "Now touch the blue tick to pay.", target: "tick" };
      return { say: "A PIN is your secret number. Here, press 1, 2, 3, 4.", target: "keypad" };
    case "paid":
      return { say: "Well done! The shop has its money. Touch the yellow button in the middle.", target: "done" };
    default:
      return { say: "Nothing went wrong. Touch the yellow Back button.", target: null };
  }
}