import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "./components/Preloader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: "Anuradha Naik Associates | Heritage Conservation & Sustainable Design",
  description: "Visualizing traditional Indian architecture through heritage conservation and sustainable design. Explore material intelligence and integrated design principles.",
  keywords: ["architecture", "heritage conservation", "sustainable design", "Indian architecture", "Jaali design", "material science"],
  authors: [{ name: "Anuradha Naik Associates" }],
  openGraph: {
    title: "Anuradha Naik Associates | Beauty Objectified",
    description: "Interactive portfolio exploring traditional Indian architecture and heritage conservation.",
    type: "website",
    locale: "en_IN",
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="antialiased">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
