import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Red Heaven Restaurant | Premium Dining in Siwan",
    template: "%s | Red Heaven Restaurant",
  },
  description: "Experience the authentic taste of North Indian, Chinese, and Mughlai cuisine at Red Heaven Restaurant, Siwan, Bihar. Offering premium dining, party hall, and catering services.",
  keywords: ["restaurant in Siwan", "Red Heaven Siwan", "best food Siwan", "party hall Siwan", "family restaurant in Bihar", "Indian cuisine", "Chinese food"],
  openGraph: {
    title: "Red Heaven Restaurant | Premium Dining in Siwan",
    description: "Experience the authentic taste of North Indian, Chinese, and Mughlai cuisine at Red Heaven Restaurant, Siwan.",
    url: "https://redheaven.in", // Update with your actual domain
    siteName: "Red Heaven Restaurant",
    images: [
      {
        url: "/images/hero-bg.jpg", // Make sure this image exists in your public folder or update to an existing one
        width: 1200,
        height: 630,
        alt: "Red Heaven Restaurant Ambient Dining",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Red Heaven Restaurant",
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${playfair.variable} ${inter.variable} font-[family-name:var(--font-inter)] antialiased bg-[var(--color-brand-black)] text-[var(--color-brand-white)]`}
      >
        {children}
      </body>
    </html>
  );
}
