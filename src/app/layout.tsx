import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "VideoGame Tracker",
  description: "Track your video game progress and achievements with ease.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  console.log("RootLayout rendered");
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
