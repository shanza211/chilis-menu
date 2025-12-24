import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import HeroNews from '@/components/ui/HeroNews';
import MenuPricesClient from './MenuPricesClient';
import { getCurrentMonth, getSEOYear, getMonthYear } from '@/lib/date-utils';

// Dynamic metadata for SEO - auto-updates with current month/year
export async function generateMetadata(): Promise<Metadata> {
  const month = getCurrentMonth();
  const year = getSEOYear();
  const monthYear = getMonthYear();

  return {
    title: `Chili's Menu Prices ${monthYear} (ALL Items + Photos)`,
    description: `Chili's Menu Prices ${monthYear}: Baby Back Ribs $24.99, Burgers $11.49, Fajitas $15.49. See 100+ items with photos, calories & nutrition. Free PDF!`,
    keywords: [
      'chilis menu prices',
      `chilis menu ${year}`,
      'chilis prices',
      'chilis baby back ribs price',
      'chilis burger price',
      'chilis menu with prices',
      'how much is chilis',
      'chilis menu pdf',
      'chilis nutrition',
      'chilis calories',
      'chilis menu items',
      'chilis kids menu',
      'chilis 3 for me',
      'chilis catering prices',
      'chilis fajitas price',
      `chilis prices ${month.toLowerCase()} ${year}`
    ],
    openGraph: {
      title: `Chili's Menu & Prices ${year} | Complete Guide with Nutrition`,
      description: `Official Chili's Menu ${year} - Baby Back Ribs, Burgers, Fajitas with Prices & Nutrition. Get calories, photos & money-saving tips!`,
      type: 'website',
      url: 'https://chilismenus.us/menu-prices',
      siteName: `Chili's Menu Prices ${year}`,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: `Chili's Menu & Prices ${year} | Complete Guide`,
      description: `Official Chili's Menu ${year} - Baby Back Ribs, Burgers, Fajitas with Prices, Nutrition & Calories!`,
    },
    alternates: {
      canonical: 'https://chilismenus.us/menu-prices',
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
  };
}

export default function MenuPricesPage() {
  return (
    <>
      <HeroNews
        title="Chili's Menu & Prices 2025"
        subtitle="Discover the complete Chili's Grill & Bar menu with real photos, updated prices, calories, and nutrition facts."
      />

      <Suspense fallback={
        <div className="section-padding bg-gray-50">
          <div className="container-custom text-center">
            <p className="text-gray-600">Loading menu...</p>
          </div>
        </div>
      }>
        <MenuPricesClient />
      </Suspense>
    </>
  );
}
