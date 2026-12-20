import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});
const bodyFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});
const terminalFont = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});
const accentFont = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const title = "Folio Note — Cursor, but for notes";

const description =
  "Folio Note is a free, offline notes app for Mac and Windows. Your own AI agents read and edit your notes, and every note stays on your computer.";

const socialImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Folio Note — Your notes. Your agents. All on your computer.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://folio.ababilx.com"),
  title,
  description,
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    title,
    description,
    siteName: "Folio Note",
    type: "website",
    url: "/",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

const fontVariables = [displayFont, bodyFont, terminalFont, accentFont]
  .map((font) => font.variable)
  .join(" ");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body className="min-h-full">
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster theme="light" position="bottom-center" />
      </body>
    </html>
  );
}
