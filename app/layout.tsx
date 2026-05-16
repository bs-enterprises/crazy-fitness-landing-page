import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Crazy Fitness Gym | Elite Training in Gachibowli, Hyderabad",
  description:
    "Crazy Fitness Gym — Premium fitness facility in Gachibowli, Hyderabad. Multi-floor gym with advanced equipment, certified trainers, personal training, boxing, zumba, HIIT, strength & cardio programs. Transform your body today.",
  keywords: [
    "gym",
    "fitness",
    "crazy fitness",
    "gachibowli",
    "hyderabad",
    "personal training",
    "boxing",
    "zumba",
    "HIIT",
    "strength training",
    "weight loss",
    "kondapur gym",
    "sri ram nagar gym",
    "best gym hyderabad",
    "elite fitness",
  ],
  authors: [{ name: "Crazy Fitness" }],
  creator: "Crazy Fitness",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://crazyfitnessgym.in",
    title: "Crazy Fitness Gym | Elite Training in Gachibowli, Hyderabad",
    description:
      "Transform your body at Crazy Fitness — Hyderabad's premium multi-floor gym with world-class equipment, certified trainers and unstoppable community.",
    siteName: "Crazy Fitness",
    images: [
      {
        url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Crazy Fitness Gym Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crazy Fitness Gym | Elite Training in Gachibowli, Hyderabad",
    description: "Transform your body at Crazy Fitness — Premium gym in Hyderabad.",
    images: ["https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80"],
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#080808" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.variable} antialiased bg-[#080808] text-white`}>
        {children}
      </body>
    </html>
  );
}
