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

// 域名已购买（2026-11-30，Cloudflare Registrar）
const SITE_URL = "https://imagetangstudio.com";
const DESCRIPTION = "Image Tang Studio is a digital visual effects and animation production studio for film and media.";

export const metadata: Metadata = {
  title: "Image Tang Studio",
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Image Tang Studio",
    description: DESCRIPTION,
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
