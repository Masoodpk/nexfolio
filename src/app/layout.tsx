import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexfolio",
  description: "No-code portfolio builder with templates, live preview, and one-click publishing."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
