import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moonshot",
  description: "yo this thing is over",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
