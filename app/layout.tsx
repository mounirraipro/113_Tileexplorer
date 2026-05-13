import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdSenseLoader from './components/AdSenseLoader';
import CookieConsentBanner from './components/CookieConsentBanner';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tile Explorer – Free Online Browser Game",
    template: "%s | Tile Explorer",
  },
  description:
    "Play Tile Explorer online free — Play Tile Explorer free online — no download, no account needed. No download, no account needed.",
  keywords: [
    "Tile Explorer",
    "Tile Explorer online",
    "Tile Explorer free",
    "free online game",
    "browser game",
    "casual game",
  ],
  authors: [{ name: "Tile Explorer Team" }],
  creator: "Tile Explorer",
  publisher: "Tile Explorer",
  metadataBase: new URL("https://tileexplorer.org"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Tile Explorer",
    title: "Tile Explorer – Free Online Browser Game",
    description:
      "Play Tile Explorer free in your browser — Play Tile Explorer free online — no download, no account needed.",
    url: "https://tileexplorer.org",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tile Explorer – Free Online Browser Game",
    description:
      "Play Tile Explorer free online — no download, no account needed. Play free online!",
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
};

function getPublisherId() {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
  if (!raw) return '';
  return raw.startsWith('ca-pub-') ? raw : `ca-pub-${raw}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = getPublisherId();

  return (
    <html lang="en">
        <head>
        <AdSenseLoader publisherId={publisherId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Tile Explorer",
              url: "https://tileexplorer.org",
              description:
                "Play Tile Explorer free online — no download, no account needed.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://tileexplorer.org/blog?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Tile Explorer",
              url: "https://tileexplorer.org",
              logo: {
                "@type": "ImageObject",
                url: "https://tileexplorer.org/og-image.png",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://tileexplorer.org/contact",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
