import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk, Fira_Code } from "next/font/google";
import "./globals.css";
import { Providers } from "@/lib/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dark Pool AMM - Zero-MEV Trading",
  description:
    "Trade at fair prices with commit-reveal batch auctions. No front-running, no sandwich attacks, no slippage advantage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${firaCode.variable} antialiased min-h-screen bg-background`}
      >
        <Providers>
          <header className="border-b border-border">
            <div className="mx-auto max-w-5xl px-4 py-3 flex items-center gap-3">
              <h1 className="font-heading font-bold text-sm tracking-tight">
                Dark Pool AMM
              </h1>
              <span className="text-[10px] text-muted-foreground font-data">
                zero-mev
              </span>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
