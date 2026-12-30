import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Intensive pages",
  description: "Pages mounted under /intensive on Webflow Cloud",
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
