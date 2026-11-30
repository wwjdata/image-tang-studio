import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

// TODO: 域名确认购买后，把下面的 isawang.co 占位换成实际域名（计划是 imagetangstudio.com）
const SITE_URL = "https://imagetangstudio.com";

export const metadata: Metadata = {
  title: "Image Tang Studio",
  description: "TODO: 一句话公司简介，替换这里。",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Image Tang Studio",
    description: "TODO: 一句话公司简介，替换这里。",
    type: "website",
    url: SITE_URL,
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${syne.variable} h-full scroll-smooth`}>
      <body className="min-h-full antialiased bg-[#0c0c0c] text-[#eeebe4]">{children}</body>
    </html>
  );
}
