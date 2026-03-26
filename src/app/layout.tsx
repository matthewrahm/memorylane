import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getLocalBusinessSchema, getFAQSchema } from "@/lib/schema";
import { FAQ_ITEMS } from "@/lib/constants";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Sell Pokémon Cards & Sports Cards for Cash | Memory Lane Collectibles",
  description:
    "Looking to sell Pokémon cards, sports cards, or collectibles? We buy card collections of all sizes and offer fast cash offers with no fees.",
  keywords: [
    "sell pokemon cards",
    "sell sports cards",
    "pokemon card buyer",
    "sports card buyer",
    "sell my card collection",
    "sell pokemon cards near me",
    "sell sports cards near me",
    "sell trading cards for cash",
    "sell collectibles",
    "cash for pokemon cards",
    "cash for sports cards",
  ],
  openGraph: {
    title: "Sell Pokémon Cards & Sports Cards for Cash",
    description:
      "Looking to sell Pokémon cards, sports cards, or collectibles? We buy card collections of all sizes and offer fast cash offers with no fees.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Pokémon Cards & Sports Cards for Cash",
    description:
      "We buy card collections of all sizes. Fast cash offers with no fees.",
  },
  icons: {
    icon: "/images/LOGO.jpg",
    apple: "/images/LOGO.jpg",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getLocalBusinessSchema()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getFAQSchema(FAQ_ITEMS)),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
