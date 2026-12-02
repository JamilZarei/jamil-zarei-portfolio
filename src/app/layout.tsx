import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const shabnam = localFont({
  src: [
    {
      path: "./fonts/Shabnam-Light-FD-WOL.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/Shabnam-FD-WOL.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Shabnam-Medium-FD-WOL.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/Shabnam-Bold-FD-WOL.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-shabnam",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jamil Zarei | Petroleum Engineer & AI Software Engineering",
  description:
    "Personal portfolio of Jamil Zarei — Petroleum Engineer (MSc, Sharif University) with field & research experience in oil and gas reservoirs and AI Software Engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${inter.variable} ${shabnam.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#060913] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
