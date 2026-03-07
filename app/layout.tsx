import type { Metadata } from "next";
import { DM_Sans, Nunito } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Lowkey-Reach | Personal outreach that gets replies",
  description:
    "Lowkey-Reach helps founders and teams send thoughtful outreach with AI-powered personalization and focused sequencing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${nunito.variable}`}>
      <body className="bg-clay-canvas text-clay-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

