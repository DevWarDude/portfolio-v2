import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import { site, socialImage, canIndex } from "@/data/site";

import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: site.url,

  title: {
    default: site.title,
    template: "%s | Ganiu Waris",
  },

  description: site.description,

  applicationName: site.brand,

  authors: [
    {
      name: site.name,
    },
  ],

  creator: site.name,

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: {
      url: "/brand/wardude.svg",
      type: "image/svg+xml",
    },
  },

  robots: {
    index: canIndex,
    follow: canIndex,
  },

  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_NG",
    type: "website",
    images: [socialImage],
  },

  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: "@DevWarDude",
    images: [socialImage.url],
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
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
