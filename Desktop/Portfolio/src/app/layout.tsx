import type { Metadata } from "next";
import { DM_Mono, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

const mono = DM_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "WELCOME MY Portfolio BY.Thanayud",
  description: "Thanayud portfolio",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    title: "Thanayud Portfolio",
    description: "Selected work, ideas, and visual experiments by Thanayud.",
    type: "website",
    images: [{ url: "/image/my%20photo.webp", width: 1200, height: 630, alt: "Thanayud portfolio" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${jakarta.variable} ${instrument.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
