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
  title: "Happy Friendship Day 💙",
  description:
    "A special Friendship Day surprise made with appreciation, memories, and gratitude.",
  keywords: [
    "Friendship Day",
    "Friend",
    "Special Website",
    "Surprise",
    "Friendship Gift",
    "Memories",
  ],
  authors: [
    {
      name: "Your Name",
    },
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-[#050816] text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}