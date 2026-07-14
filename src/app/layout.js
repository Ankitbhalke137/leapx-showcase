import "./globals.css";

export const metadata = {
  title: "LeapX-Pune — Developer Collective",
  description:
    "A collaborative hub of 11 developers engineering modern web ecosystems from Pune.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
