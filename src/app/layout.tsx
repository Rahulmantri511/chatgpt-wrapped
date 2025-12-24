import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChatGPT Wrapped | Your AI Year in Review",
  description: "Discover your AI journey this year. See your top topics, conversation stats, and more in a beautiful Spotify Wrapped-style experience.",
  keywords: "ChatGPT, Wrapped, AI, statistics, year in review, conversations, analytics",
  openGraph: {
    title: "ChatGPT Wrapped | Your AI Year in Review",
    description: "Discover your AI journey this year. See your top topics, conversation stats, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
