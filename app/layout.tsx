import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Poppins,
  Tangerine,
} from "next/font/google";
import { weddingConfig } from "@/config/wedding";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const tangerine = Tangerine({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-tangerine",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: weddingConfig.meta.siteTitle,
  description: weddingConfig.meta.description,
  openGraph: {
    title: weddingConfig.meta.ogTitle,
    description: weddingConfig.meta.ogDescription,
    type: "website",
    locale: "en_IN",
    siteName: "Rohith & Aparna Wedding",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Rohith B. & Aparna A. S. Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: weddingConfig.meta.ogTitle,
    description: weddingConfig.meta.ogDescription,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F8F4EB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${tangerine.variable} ${playfair.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen paper-texture text-brown antialiased selection:bg-lotus/30">
        {children}
      </body>
    </html>
  );
}
