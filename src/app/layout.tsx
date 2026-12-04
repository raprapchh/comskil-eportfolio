import type { Metadata } from "next";
import { Inter, Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({ variable: "--ff-syne", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--ff-space", subsets: ["latin"] });
const inter = Inter({ variable: "--ff-inter", subsets: ["latin"] });

const description =
  "COMSKIL E-Portfolio of Raphael Antoine Chanliongco, De La Salle University Manila, AY 2026-2027 Term 1.";

export const metadata: Metadata = {
  // Makes the preview image URL absolute, as link previews require.
  metadataBase: new URL("https://raprapchh.github.io"),
  title: "Raphael Antoine Chanliongco | COMSKIL E-Portfolio",
  description,
  // og.png: 1200x630 preview (green card, name, portrait). A static file, so GitHub Pages serves it as image/png.
  openGraph: {
    type: "website",
    title: "Raphael Antoine Chanliongco | COMSKIL E-Portfolio",
    description,
    images: [{ url: "/comskil-eportfolio/og.png", width: 1200, height: 630, alt: "Raphael Antoine Chanliongco, COMSKIL E-Portfolio" }],
  },
  twitter: { card: "summary_large_image" },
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
