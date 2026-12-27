import "./globals.css";

export const metadata = {
  title: "Samarth",
  description: "A practice phone that makes older people capable with a real one",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700&family=Mukta:wght@400;600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
