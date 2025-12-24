import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Script from "next/script";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://chilismenu.us';
const siteName = "Chili's Menu & Prices 2025";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Chili's Menu & Prices [2025] - Complete Menu with Photos & Nutrition",
    template: `%s | ${siteName}`,
  },
  description: "Complete Chili's menu with photos, prices, nutrition & deals. Find your favorite dishes, plan meals, and save with coupons. Updated for 2025.",
  keywords: [
    "chilis menu",
    "chilis menu with prices",
    "chilis menu 2025",
    "chilis prices",
    "chilis nutrition",
    "chilis coupons",
    "chilis deals",
    "chilis meal planner",
  ],
  authors: [{ name: "Chili's Menu Guide" }],
  creator: "Chili's Menu Team",
  publisher: "Chili's Menu Guide",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteName,
    title: "Chili's Menu & Prices [2025] - Complete Menu with Photos & Nutrition",
    description: "Complete Chili's menu with photos, prices, nutrition & deals. Find your favorite dishes, plan meals, and save with coupons.",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Chili's Menu & Prices 2025",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chili's Menu & Prices [2025]",
    description: "Complete Chili's menu with photos, prices, nutrition & deals.",
    images: [`${siteUrl}/og-image.jpg`],
    creator: "@chilismenu",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/chilis-logo.png', sizes: 'any' },
      { url: '/chilis-logo.png', sizes: '32x32', type: 'image/png' },
      { url: '/chilis-logo.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/chilis-logo.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/chilis-logo.png',
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteName,
    "url": siteUrl,
    "logo": `${siteUrl}/logo.png`,
    "sameAs": [
      "https://www.facebook.com/chilis",
      "https://twitter.com/chilis",
      "https://www.instagram.com/chilis",
      "https://www.youtube.com/chilis"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteName,
    "url": siteUrl,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${siteUrl}/menu-prices?search={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="en">
      <head>
        {/* JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />

        {/* Google Analytics - Add your tracking ID */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </body>
    </html>
  );
}
