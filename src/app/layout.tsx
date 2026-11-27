import type { Metadata, Viewport } from "next";
import {
  Cinzel_Decorative,
  Playfair_Display_SC,
  Great_Vibes,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});

const playfairDisplaySC = Playfair_Display_SC({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-playfair-sc",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};


export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://wedding-invitation-pearl-eight.vercel.app"
  ),
  title: "Sanskriti & Anshul | Wedding Invitation",
  description:
    "Experience the royal Indian wedding invitation of Sanskriti & Anshul — vibrant ceremonies, traditions, and love. February 14, 2027 in Utraula.",
  openGraph: {
    title: "Sanskriti & Anshul's Wedding Invitation",
    description:
      "Join us on February 14, 2027 in Utraula. You're cordially invited to the grand wedding celebrations of Sanskriti Sharma & Anshul Gupta.",
    type: "website",
    locale: "en_IN",
    siteName: "Sanskriti & Anshul Wedding",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanskriti & Anshul's Wedding Invitation",
    description:
      "Join us on February 14, 2027 in Utraula. You're cordially invited to the grand wedding celebrations.",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzelDecorative.variable} ${playfairDisplaySC.variable} ${greatVibes.variable} ${cormorantGaramond.variable} antialiased`}
    >
      <body className="h-full bg-[#1a0e04] overflow-hidden">{children}</body>
    </html>
  );
}
