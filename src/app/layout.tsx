import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gelto — Creative Digital Agency",
  description: "We are a creative digital agency crafting unique digital experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
