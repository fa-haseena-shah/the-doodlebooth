import { Analytics } from "@vercel/analytics/next"
import { Cedarville_Cursive, Send_Flowers, Inter  } from "next/font/google";
import localFont from 'next/font/local';
import "./globals.css";

const cdCursive = Cedarville_Cursive({
  variable: "--font-family-cedarville",
  weight: "400",
});

const sendFlowers = Send_Flowers({
  variable: "--font-family-send-flowers",
  weight: "400",
});

const inter = Inter({
  variable: "--font-family-inter",
});

const faFont = localFont({
  src: '../public/fonts/fa-solid-900.woff2',
  variable: '--font-family-fa',
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cdCursive.variable} ${sendFlowers.variable} ${inter.variable} ${faFont.variable} h-full antialiased`}
    >
      <head>
        <title>DoodleBooth | Get Doodled or Photoboothed...Or Do Both!</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="min-h-full flex flex-col bg-[#F5F4EC]">{children}</body>
      <Analytics />
    </html>
  );
}
