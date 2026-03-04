import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lowkey-Reach — Outreach That Doesn't Feel Like Outreach",
  description:
    "Lowkey-Reach helps creators, founders, and small teams send personalized outreach at scale — without the spam. AI-powered lead gen that actually converts.",
  openGraph: {
    title: "Lowkey-Reach — Outreach That Doesn't Feel Like Outreach",
    description:
      "AI-powered outreach for creators, founders, and small teams. Personalized at scale.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
