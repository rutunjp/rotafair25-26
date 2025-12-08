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
  metadataBase: new URL("https://rotafair.vercel.app"), // TODO: Update with actual domain when deployed
  title: "Rotafair | Joy of Giving",
  description: "A community initiative by Rotaract Club of Vadodara. Join us in bringing dignity, choice, and joy to underprivileged children.",
  openGraph: {
    title: "Rotafair | Joy of Giving",
    description: "A community initiative by Rotaract Club of Vadodara. Join us in bringing dignity, choice, and joy to underprivileged children.",
    url: "https://rotafair.vercel.app",
    siteName: "Rotafair",
    images: [
      {
        url: "/assets/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Rotafair Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rotafair | Joy of Giving",
    description: "A community initiative by Rotaract Club of Vadodara.",
    images: ["/assets/images/logo.png"],
  },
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
