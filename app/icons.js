// Every picture in the app, drawn by us. We don't copy real app logos.

// Colourful app icons: a rounded square with a drawing on top.
const APP_ICONS = {
  camera: ["#7A858E", <><path d="M12 21h8l4-6h12l4 6h8a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V24a3 3 0 0 1 3-3z" fill="#F4F6F8" /><circle cx="30" cy="33" r="10" fill="#26323A" /><circle cx="30" cy="33" r="6" fill="#4C8FD6" /><circle cx="27.5" cy="30.5" r="2" fill="#FFFFFF" /></>],
  photos: ["#FFFFFF", <><rect x="9" y="12" width="42" height="36" rx="5" fill="#BFE0F2" /><circle cx="40" cy="22" r="5" fill="#FFB22E" /><path d="M9 42l13-15 11 12 6-6 12 11a5 5 0 0 1-5 4H14a5 5 0 0 1-5-5z" fill="#3C8A57" /></>],
  clock: ["#26323A", <><circle cx="30" cy="30" r="21" fill="#FFFFFF" /><path d="M30 13v3M30 44v3M13 30h3M44 30h3" stroke="#8A949B" strokeWidth="2.5" /><path d="M30 30l-9-6M30 30V17" stroke="#1B2328" strokeWidth="3.5" strokeLinecap="round" /><circle cx="30" cy="30" r="2.5" fill="#D9480F" /></>],
  maps: ["#A8D8A0", <><path d="M0 40L60 14v10L0 51zM18 0l14 60h9L27 0z" fill="#FFFFFF" /><path d="M0 24l19-9-4-15H0zM45 60h15V34L41 42z" fill="#A9D3F0" /><path d="M37 41s-11-10-11-18a11 11 0 0 1 22 0c0 8-11 18-11 18z" fill="#C93A2B" /><circle cx="37" cy="23" r="4" fill="#FFFFFF" /></>],
  calendar: ["#FFFFFF", <><path d="M0 15A15 15 0 0 1 15 0h30a15 15 0 0 1 15 15v3H0z" fill="#C93A2B" /><text x="30" y="14" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF" fontFamily="Mukta, sans-serif">SAT</text><text x="30" y="49" textAnchor="middle" fontSize="31" fontWeight="700" fill="#1B2328" fontFamily="Mukta, sans-serif">26</text></>],
  settings: ["#69747C", <><polygon points="44.1,26.6 49.8,26.9 49.8,33.1 44.1,33.4 42.4,37.6 46.2,41.8 41.8,46.2 37.6,42.4 33.4,44.1 33.1,49.8 26.9,49.8 26.6,44.1 22.4,42.4 18.2,46.2 13.8,41.8 17.6,37.6 15.9,33.4 10.2,33.1 10.2,26.9 15.9,26.6 17.6,22.4 13.8,18.2 18.2,13.8 22.4,17.6 26.6,15.9 26.9,10.2 33.1,10.2 33.4,15.9 37.6,17.6 41.8,13.8 46.2,18.2 42.4,22.4" fill="#F4F6F8" stroke="#F4F6F8" strokeWidth="2" strokeLinejoin="round" /><circle cx="30" cy="30" r="6.5" fill="#69747C" /></>],
  music: ["#C2476E", <><path d="M23 43V18l20-4v24" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" /><circle cx="18.5" cy="43" r="5.5" fill="#FFFFFF" /><circle cx="38.5" cy="38" r="5.5" fill="#FFFFFF" /></>],
  contacts: ["#D9822B", <><circle cx="30" cy="23" r="9" fill="#FFFFFF" /><path d="M12 48a18 15 0 0 1 36 0z" fill="#FFFFFF" /></>],
  phone: ["#2E9E4F", <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="#FFFFFF" transform="translate(14 14) scale(1.33)" /></>],
  sms: ["#2B72C4", <><path d="M14 14h32a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H27l-11 9v-9h-2a5 5 0 0 1-5-5V19a5 5 0 0 1 5-5z" fill="#FFFFFF" /><path d="M18 24h24M18 32h16" stroke="#2B72C4" strokeWidth="3.5" strokeLinecap="round" /></>],
  pay: ["#2F4BC7", <><path d="M19 15h23M19 24h23M19 15h7a9 9 0 0 1 0 18h-7l16 14" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></>],
  chat: ["#23804F", <><path d="M17 13h26a7 7 0 0 1 7 7v16a7 7 0 0 1-7 7H29l-10 8v-8h-2a7 7 0 0 1-7-7V20a7 7 0 0 1 7-7z" fill="#FFFFFF" /><circle cx="20.5" cy="28" r="3" fill="#23804F" /><circle cx="30" cy="28" r="3" fill="#23804F" /><circle cx="39.5" cy="28" r="3" fill="#23804F" /></>],
};

export function AppIcon({ name }) {
  const [color, drawing] = APP_ICONS[name];
  return (
    <svg className="app-icon" viewBox="0 0 60 60" aria-hidden="true">
      <rect width="60" height="60" fill={color} />
      {drawing}
    </svg>
  );
}

// Simple line icons, used inside the payment app.
const LINES = {
  qr: <><rect x="4" y="4" width="6" height="6" /><rect x="14" y="4" width="6" height="6" /><rect x="4" y="14" width="6" height="6" /><path d="M14 14h2v2M20 14v6h-6" /></>,
  mob: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>,
  bank: <><path d="M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M4 20h16" /></>,
  rs: <><path d="M7 5h10M7 9h10M7 5h3a4 4 0 0 1 0 8H7l7 6" /></>,
  bulb: <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 11c.6.5.5 1 .5 1.5h6c0-.5 0-1 .5-1.5A6 6 0 0 0 12 3z" /></>,
  gas: <><path d="M12 3s6 6 6 11a6 6 0 0 1-12 0c0-5 6-11 6-11z" /></>,
  tv: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M8 21h8" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

export function LineIcon({ name, size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {LINES[name]}
    </svg>
  );
}

export function Avatar({ skin, hair, shirt }) {
  return (
    <svg className="avatar" viewBox="0 0 50 50" aria-hidden="true">
      <rect width="50" height="50" fill="#dde6ea" />
      <path d="M6 50a19 15 0 0 1 38 0z" fill={shirt} />
      <rect x="21" y="28" width="8" height="10" fill={skin} />
      <circle cx="25" cy="22" r="10" fill={skin} />
      <path d="M14.5 21a10.5 11 0 0 1 21 0q-6-1-9-5-4 5-12 5z" fill={hair} />
    </svg>
  );
}

export function Wallpaper() {
  return (
    <svg className="wallpaper" viewBox="0 0 354 540" preserveAspectRatio="none" aria-hidden="true">
      <rect width="354" height="540" fill="#27567a" />
      <circle cx="290" cy="110" r="34" fill="#f0b76a" />
      <path d="M0 250l90-80 80 70 70-50 114 90v260H0z" fill="#3b6e8f" />
      <path d="M0 340q90-70 180-20t174-10v230H0z" fill="#1f4a5f" />
      <path d="M0 440q120-50 354 10v90H0z" fill="#163847" />
    </svg>
  );
}
