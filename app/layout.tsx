import type { Metadata } from "next";
import {
  Inter,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";

import "./globals.css";
import Navbar from "@/components/layout/navbar";
import FloatingWhatsapp from "@/components/ui/FloatingWhatsapp";
import Footer from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sbvt.vercel.app"),

  title: {
    default: "SBVT Environmental Engineers",
    template: "%s | SBVT Environmental Engineers",
  },

  description:
    "SBVT Environmental Engineers specializes in advanced air pollution control systems including Dust Collection Systems, Fume Exhaust Systems, Wet Scrubbers, Dry Scrubbers, and Industrial Blowers.",

  keywords: [
    "Environmental Engineers",
    "Dust Collection System",
    "Fume Exhaust System",
    "Wet Scrubber",
    "Dry Scrubber",
    "Industrial Blowers",
    "Pollution Control",
    "Industrial Engineering",
  ],

  authors: [
    {
      name: "INFY",
    },
  ],

  creator: "INFY",

  openGraph: {
    title: "SBVT Environmental Engineers",
    description:
      "Engineering Cleaner Industries with innovative air pollution control solutions.",
    type: "website",
    locale: "en_IN",
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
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
      suppressHydrationWarning
      className={`
        ${inter.variable}
        ${jakarta.variable}
        ${space.variable}
      `}
    >
      <body
        className="
    min-h-screen
    bg-background
    text-foreground
    antialiased
    overflow-x-hidden
    flex
    flex-col
  "
      >
        <Navbar />

        <main className="flex-1">
          {children}
        </main>

        <Footer />

        <FloatingWhatsapp />
      </body>
    </html>
  );
}