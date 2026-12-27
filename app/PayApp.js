const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "✓"];

function Keypad({ value, setValue, max, onDone, ring }) {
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

export default function PayApp({ screen, go, shop, amount, setAmount, pin, setPin, target }) {
  const ring = (name) => (target === name ? " ring" : "");

  if (screen === "pay") {
    return (
      <div className="payapp">
        <h1 className="bar">UPI Pay</h1>
        <p className="demo">Practice app. Pretend money.</p>
        <div className="actions">
          <button className={"action" + ring("scan")} onClick={() => go("scan")}>🔳<br />Scan QR</button>
          <button className="action">📱<br />To mobile</button>
          <button className="action">🏦<br />To bank</button>
        </div>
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
        <p>Touch the square to scan it</p>
      </div>
    );
  }

  if (screen === "amount") {
    return (
      <div className="payapp">
        <h1 className="bar">Pay a shop</h1>
        <p className="demo">Practice app. Pretend money.</p>
        <div className="middle">
          <strong>{shop.name}</strong>
          <span className="money">₹{amount || "0"}</span>
        </div>
        <Keypad value={amount} setValue={setAmount} max={5} ring={ring} onDone={() => amount === shop.amount && go("pin")} />
      </div>
    );
  }

  if (screen === "pin") {
    return (
      <div className="payapp">
        <h1 className="bar">₹{amount} to {shop.name}</h1>
        <p className="demo">Practice PIN: 1234. Never type your real PIN here.</p>
        <div className="middle">
          <strong>Enter UPI PIN</strong>
          <span className="money">{"●".repeat(pin.length) || "– – – –"}</span>
        </div>
        <Keypad value={pin} setValue={setPin} max={4} ring={ring} onDone={() => (pin === "1234" ? go("paid") : setPin(""))} />
      </div>
    );
  }

  return (
    <div className="payapp paid">
      <span className="money">✓ ₹{amount}</span>
      <p>Paid to {shop.name}</p>
      <button className={"back" + ring("done")} onClick={() => go("home")}>Done</button>
    </div>
  );
}
