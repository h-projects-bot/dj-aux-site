import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "DJ Aux — Signal in the Noise",
  description: "DJ Aux official site. Tech-forward mixes, live sets, and latest uploads.",
  metadataBase: new URL("https://dj-aux-site.vercel.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-cream antialiased`}>
        {children}
      </body>
    </html>
  );
}
