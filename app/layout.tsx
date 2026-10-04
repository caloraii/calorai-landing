import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CALORAI - AI Fitness & Nutrition App",
  description:
    "Track calories, meals, workouts, water, and daily goals with CALORAI — your AI-powered nutrition coach.",
  metadataBase: new URL("https://www.calorai.app"),
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
    shortcut: "/logo.png",
  },
  openGraph: {
    title: "CALORAI - AI Fitness & Nutrition App",
    description:
      "Track calories, meals, workouts, water, and daily goals with CALORAI — your AI-powered nutrition coach.",
    url: "https://www.calorai.app",
    siteName: "CALORAI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CALORAI - AI Fitness & Nutrition App",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "CALORAI - AI Fitness & Nutrition App",
    description:
      "Track calories, meals, workouts, water, and daily goals with CALORAI — your AI-powered nutrition coach.",
    images: ["/og-image.png"],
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
      className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
