import { Avatar, LineIcon } from "./icons";

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "✓"];

const SEND = [["mob", "To mobile"], ["bank", "To bank"], ["rs", "Balance"]];
const BILLS = [["mob", "Mobile"], ["bulb", "Electricity"], ["gas", "Gas"], ["tv", "TV"]];
const PEOPLE = [
  { name: "Ravi", skin: "#b87b4f", hair: "#1b1b1b", shirt: "#3e6fb0" },
  { name: "Pooja", skin: "#c98f63", hair: "#2a1710", shirt: "#b4432f" },
  { name: "Papa", skin: "#a86c44", hair: "#d5d5d5", shirt: "#f1f1f1" },
  { name: "Sunita", skin: "#d3a077", hair: "#8c8c8c", shirt: "#6b4e9b" },
];

export function Keypad({ value, setValue, max, onDone, ring }) {
  function press(key) {
    if (key === "✓") onDone();
    else if (key === "⌫") setValue(value.slice(0, -1));
    else if (value.length < max) setValue(value + key);
  }

  return (
    <div className={"keypad" + ring("keypad")}>
      {KEYS.map((key) => (
        <button key={key} className={"key" + (key === "✓" ? " tick" + ring("tick") : "")} onClick={() => press(key)}>
          {key}
        </button>
      ))}
    </div>
  );
}

function QrCode() {
  const squares = [];
  for (let y = 0; y < 15; y++) {
    for (let x = 0; x < 15; x++) {
      const corner = (x < 5 && y < 5) || (x > 9 && y < 5) || (x < 5 && y > 9);
      if (!corner && (x * y + x * 3 + y * 5) % 7 < 3) {
        squares.push(<rect key={x + "-" + y} x={x} y={y} width="1" height="1" />);
      }
    }
  }
  return (
    <svg viewBox="0 0 15 15" width="190" aria-hidden="true">
      {squares}
      {[[0, 0], [11, 0], [0, 11]].map(([x, y]) => (
        <g key={x + "-" + y}>
          <rect x={x + 0.3} y={y + 0.3} width="3.4" height="3.4" fill="none" stroke="black" strokeWidth="0.6" />
          <rect x={x + 1.2} y={y + 1.2} width="1.6" height="1.6" />
        </g>
      ))}
    </svg>
  );
}

// The PIN page. The scammer uses the same page, just as in real life.
export function PinPage({ to, pin, setPin, onRight, t, ring }) {
  return (
    <div className="payapp">
      <h1 className="bar">₹{to.amount} to {to.name}</h1>
      <p className="demo">{t.pinNote}</p>
      <div className="middle">
        <strong>Enter UPI PIN</strong>
        <span className="money">{"●".repeat(pin.length) || "– – – –"}</span>
      </div>
      <Keypad value={pin} setValue={setPin} max={4} ring={ring} onDone={() => (pin === "1234" ? onRight() : setPin(""))} />
    </div>
  );
}

export default function PayApp({ screen, go, shop, onPaid, amount, setAmount, pin, setPin, target, t }) {
  const ring = (name) => (target === name ? " ring" : "");

  if (screen === "pay") {
    return (
      <div className="payapp pay-home">
        <h1 className="bar">UPI Pay</h1>
        <p className="demo">{t.demo}</p>
        <section>
          <h2>Send money</h2>
          <div className="actions">
            <button className="action" onClick={() => go("scan")}>
              <span className={"tile" + ring("scan")}><LineIcon name="qr" /></span>Scan QR
            </button>
            {SEND.map(([icon, name]) => (
              <button key={name} className="action"><span className="tile"><LineIcon name={icon} /></span>{name}</button>
            ))}
          </div>
        </section>
        <section>
          <h2>Bills and recharge</h2>
          <div className="actions">
            {BILLS.map(([icon, name]) => (
              <button key={name} className="action"><span className="tile pale"><LineIcon name={icon} /></span>{name}</button>
            ))}
          </div>
        </section>
        <section>
          <h2>People</h2>
          <div className="actions">
            {PEOPLE.map((person) => (
              <button key={person.name} className="action"><Avatar {...person} />{person.name}</button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (screen === "scan") {
    return (
      <div className="payapp camera">
        <button className={"qr" + ring("qr")} onClick={() => go("amount")}>
          <strong>{shop.name}</strong>
          <QrCode />
        </button>
        <p>{t.scanNote}</p>
      </div>
    );
  }

  if (screen === "amount") {
    return (
      <div className="payapp">
        <h1 className="bar">Pay a shop</h1>
        <p className="demo">{t.demo}</p>
        <div className="middle">
          <strong>{shop.name}</strong>
          <span className="money">₹{amount || "0"}</span>
        </div>
        <Keypad value={amount} setValue={setAmount} max={5} ring={ring} onDone={() => amount === shop.amount && go("pin")} />
      </div>
    );
  }

  if (screen === "pin") {
    return <PinPage to={shop} pin={pin} setPin={setPin} onRight={() => go("paid")} t={t} ring={ring} />;
  }

  return (
    <div className="payapp paid">
      <span className="money">✓ ₹{amount}</span>
      <p>Paid to {shop.name}</p>
      <button className={"back" + ring("done")} onClick={onPaid}>{t.done}</button>
    </div>
  );
}
