import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Grain } from "./components/Grain";

export const metadata: Metadata = {
  title: "Norex Media — The Master Key",
  description:
    "Norex Media is a Nigeria-built, globally-operating media group. Strategy, content, ads, funnels, PR, outdoor, software and skilling — one key, every door.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=general-sans@400,500,600&display=swap"
        />
      </head>
      <body className="flex min-h-full flex-col bg-plum-black text-ivory antialiased">
        <Grain />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
