import type { Metadata } from "next";
import localFont from "next/font/local";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const frutiger = localFont({
  src: [
    { path: "../public/assets/fonts/frutiger/Frutiger.ttf", weight: "400", style: "normal" },
    { path: "../public/assets/fonts/frutiger/Frutiger_bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-frutiger",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  title: "Rotafair | Joy of Giving",
  description: "A community initiative by Rotaract Club of Vadodara.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${frutiger.variable} ${openSans.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
