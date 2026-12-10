import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font" });

export const metadata = {
  title: "Hovalink | Connecting people and places",
  description:
    "Hovalink brings Starlink satellite internet to places that need it. Starting at St. Michael's Market, Aba.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={outfit.variable}>
      <body>{children}</body>
    </html>
  );
}
