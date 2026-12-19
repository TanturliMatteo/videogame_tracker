import type { Metadata } from "next";
import { Pixelify_Sans, Inter } from "next/font/google";

import "./globals.css";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";

export const metadata: Metadata = {
  title: "VideoGame Tracker",
  description: "Track your video game progress and achievements with ease.",
};

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  variable: "--font-title",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  console.log("RootLayout rendered");
  return (
    <html lang="en" className={`${pixelifySans.variable} ${inter.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
