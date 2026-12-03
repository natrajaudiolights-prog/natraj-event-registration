import type { Metadata } from "next";
import { Baloo_2, Rajdhani, Khand } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["devanagari", "latin"],
  variable: "--font-baloo",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const khand = Khand({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-khand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Audiotrack Live Outdoor Demo 2026 | Natraj Audio & Lights",
  description:
    "साताऱ्यातील प्रोफेशनल साउंड सिस्टीमचा लाईव्ह आउटडोअर डेमो. 13 डिसेंबर 2026. आजच मोफत नोंदणी करा.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr" data-scroll-behavior="smooth">
      <body
        className={`${baloo.variable} ${rajdhani.variable} ${khand.variable}`}
      >
        {children}
      </body>
    </html>
  );
}