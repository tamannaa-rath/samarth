import "./globals.css";

export const metadata = {
  title: "Samarth",
  description: "A practice phone that makes older people capable with a real one",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}