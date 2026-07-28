import "./globals.css";

export const metadata = {
  title: "Aurora — Welcome back",
  description: "A polished liquid-glass authentication experience."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
