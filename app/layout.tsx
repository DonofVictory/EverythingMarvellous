import type { Metadata } from "next";
import { Fredoka, Shrikhand } from "next/font/google";
import "./globals.css";

const display = Shrikhand({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const body = Fredoka({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EverythingMarvellous | Mobile videographer in Lagos",
  description:
    "Rate card for EverythingMarvellous: wedding content and brand shoots by a Lagos mobile videographer, vlogger, voice-over artist and content creator.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
