
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CineCircle | Every Movie. Every Feeling.",
  description:
    "Discover movies, share your opinions and connect with cinema lovers.",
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
