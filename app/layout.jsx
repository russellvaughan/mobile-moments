import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata = {
  title: "Mobile Moments",
  description: "Book mobile beauty and personal care visits at home.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
