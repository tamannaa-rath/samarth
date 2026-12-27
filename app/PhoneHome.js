import { AppIcon, Wallpaper } from "./icons";

const APPS = [
  { id: "calendar", name: "Calendar" },
  { id: "clock", name: "Clock" },
  { id: "maps", name: "Maps" },
  { id: "settings", name: "Settings" },
  { id: "photos", name: "Photos" },
  { id: "pay", name: "UPI Pay" },
  { id: "chat", name: "Chat" },
  { id: "music", name: "Music" },
];

// The bottom row, like on a real phone.
const DOCK = [
  { id: "phone", name: "Phone" },
  { id: "contacts", name: "Contacts" },
  { id: "sms", name: "Messages" },
  { id: "camera", name: "Camera" },
];

export function appName(id) {
  return [...APPS, ...DOCK].find((app) => app.id === id)?.name;
}

export default function PhoneHome({ target, onOpen }) {
  function button(app) {
    return (
      <button key={app.id} className="app" onClick={() => onOpen(app.id)}>
        <span className={"icon" + (target === app.id ? " ring" : "")}><AppIcon name={app.id} /></span>
        {app.name}
      </button>
    );
  }

  return (
    <div className="phone-home">
      <Wallpaper />
      <strong className="big-clock">10:30</strong>
      <div className="apps">{APPS.map(button)}</div>
      <div className="apps dock">{DOCK.map(button)}</div>
    </div>
  );
}
