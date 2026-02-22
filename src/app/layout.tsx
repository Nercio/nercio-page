import type { Metadata } from "next";
import { Syne, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nércio Nordino Nhatave | Information & Telecommunications Engineer",
  description:
    "Portfolio of Nércio Nordino Nhatave — Software Developer, Information and Telecommunications Engineer. Next.js, React, Django, React Native.",
  openGraph: {
    title: "Nércio Nordino Nhatave — Engineer & Developer",
    description:
      "Software development, web and mobile apps, CMS and full‑stack projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${sourceSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
