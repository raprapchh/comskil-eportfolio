import type { Metadata } from "next";
import { Inter, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({ variable: "--ff-syne", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--ff-space", subsets: ["latin"] });
const inter = Inter({ variable: "--ff-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Raphael Antoine Chanliongco | COMSKIL E-Portfolio",
  description: "COMSKIL E-Portfolio, AY 2026-2027 Term 1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        {/* Without JS the reveal animation never runs: show everything */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}[data-desktop-nav]{display:block!important}[data-menu]{display:none!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
