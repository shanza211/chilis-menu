import Link from 'next/link';
import HomePageCoupons from '@/components/HomePageCoupons';
import ChilisInformation from '@/components/ChilisInformation';
import ChilisCustomization from '@/components/ChilisCustomization';
import MealPlannerCTA from '@/components/MealPlannerCTA';
import ChilisReviews from '@/components/ChilisReviews';
import Image from 'next/image';
import { Metadata } from 'next';
import { getHomepageData } from '@/lib/wordpress';

export const revalidate = 3600; // ISR: Revalidate every hour

export async function generateMetadata(): Promise<Metadata> {
  // Use static metadata to avoid WordPress API dependency
  return {
    title: "Chili's Menu & Prices [2025] | Complete Menu with Photos",
    description: "Explore Chili's complete menu with real photos, updated prices, calories, and nutrition facts. Find appetizers, burgers, fajitas, steaks, desserts & more. Updated for 2025.",
    keywords: ["chili's menu", "chili's prices", "chili's menu with prices", "chili's grill and bar menu", "chili's nutrition", "chili's menu 2025"],
    openGraph: {
      title: "Chili's Menu & Prices [2025] | Complete Menu with Photos",
      description: "Explore Chili's complete menu with real photos, updated prices, calories, and nutrition facts for 2025.",
      type: 'website',
      images: ['/og-image.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: "Chili's Menu & Prices [2025]",
      description: "Complete Chili's menu with photos, prices, nutrition & deals.",
      images: ['/og-image.jpg'],
    },
  };
}

export default async function Home() {
  const { pageData, featuredMenuItems, recentPosts } = await getHomepageData();

  // Schema markup for homepage
  const restaurantSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Chili's Grill & Bar",
    "image": "https://chilismenu.us/og-image.jpg",
    "@id": "https://chilismenu.us",
    "url": "https://chilismenu.us",
    "servesCuisine": "American",
    "priceRange": "$$",
    "menu": "https://chilismenu.us/menu-prices",
  };

  return (
    <>
      {/* Inject Yoast Schema if available */}
      {pageData?.seo?.schema?.raw && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: pageData.seo.schema.raw }}
        />
      )}

      {/* Restaurant Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />

      {/* Hero Section - Compact with Red Overlay */}
      <section className="relative py-6 md:py-8 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/homaage-hero-Section.png)' }}
        ></div>

        {/* Red Semi-Transparent Overlay (Chipotle Style) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#EE2722]/85 via-[#C41E2E]/80 to-[#8B1A1F]/85"></div>

        <div className="container-custom relative z-10">
          {/* Update Badge */}
          <div className="text-center mb-3">
            <div className="inline-block bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5">
              <p className="text-white text-xs font-semibold">
                LIVE UPDATE: DECEMBER 23, 2025
              </p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center">
            {/* Main Heading */}
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight drop-shadow-lg">
              Chili's Menu with Prices (December 2026)
            </h1>

            {/* Subtitle */}
            <p className="text-base text-white mb-5 leading-relaxed drop-shadow-md">
              <strong>Complete 2026 Menu</strong> • Baby Back Ribs, Burgers, Fajitas & More • <strong>Nutrition Facts</strong>
              <br className="hidden md:block" />• Free PDF Download • Exclusive Coupons • Updated Daily from <strong>1,600+ Locations</strong>
            </p>

            {/* Info Boxes - Compact */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
              <div className="bg-white/10 backdrop-blur-sm border border-white/30 rounded-lg p-3 text-center">
                <div className="text-white font-bold text-sm mb-1">Hand-Cut Steaks Daily</div>
                <div className="text-white/90 text-xs">Every steak cut fresh in-house by expert meat cutters</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/30 rounded-lg p-3 text-center">
                <div className="text-white font-bold text-sm mb-1">Complete Nutrition Info</div>
                <div className="text-white/90 text-xs">Calorie counts and dietary details for every item</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/30 rounded-lg p-3 text-center">
                <div className="text-white font-bold text-sm mb-1">Updated December 2026</div>
                <div className="text-white/90 text-xs">Current prices and menu offerings</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/30 rounded-lg p-3 text-center">
                <div className="text-white font-bold text-sm mb-1">Early Dine Specials</div>
                <div className="text-white/90 text-xs">11 dinners at $11.49. Mon-Thu until 6 PM</div>
              </div>
            </div>

            {/* Expert Guide Box - Compact */}
            <div className="bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-xl p-5 mb-5">
              <div className="flex justify-center mb-3">
                <div className="inline-flex items-center gap-2 bg-white text-[#EE2722] px-4 py-1.5 rounded-full font-bold text-xs">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Expert Guide by Real Customers
                </div>
              </div>

              <p className="text-white leading-relaxed text-sm drop-shadow-md">
                The most comprehensive <strong>Chili's Grill & Bar menu guide</strong> with verified prices for December 2026! Browse every <strong>menu item</strong> - Baby Back Ribs ($18.99), signature <strong>Big Mouth Burgers</strong> ($11.49), sizzling <strong>Fajitas</strong> ($15.49), Chicken Crispers, and our incredible <strong>3 For Me deal</strong> at $10.99. <strong>Download the official menu PDF</strong> with complete nutrition info, calorie counts, and protein details. Navigate by category from appetizers to desserts and entrees. Access exclusive <strong>Chili's coupons</strong> and deals including BOGO appetizers. All menu info verified daily at <strong>1,600+ locations</strong> nationwide and deals.
              </p>

              {/* Last Verified Badge */}
              <div className="flex justify-center mt-4">
                <div className="inline-flex items-center gap-2 bg-[#2E7D32] text-white px-4 py-2 rounded-lg font-semibold text-xs shadow-lg">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Last Verified Visit: Dec 23, 2025
                </div>
              </div>
            </div>

            {/* CTA Buttons - Rounded Pills (Chili's Style) */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/menu-prices" className="inline-flex items-center justify-center px-8 py-3 bg-[#EE2722] hover:bg-[#C4162E] text-white rounded-full font-bold text-sm uppercase tracking-wide hover:shadow-xl transition-all shadow-lg">
                VIEW COMPLETE MENU
              </Link>
              <Link href="/coupons" className="inline-flex items-center justify-center px-8 py-3 bg-white hover:bg-[#EE2722] text-[#EE2722] hover:text-white border-2 border-white rounded-full font-bold text-sm uppercase tracking-wide transition-all shadow-lg">
                FIND LOCATION NEAR YOU
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Chili's Menu With Prices Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
              Complete Chili's Menu With Prices - December 2025
            </h2>

            <div className="text-gray-700 space-y-4 leading-relaxed">
              <p>
                Welcome to the most comprehensive <Link href="/menu-prices" className="text-[#D0021B] font-semibold hover:underline">Chili's Grill & Bar menu</Link> guide with current prices, nutrition facts, and complete ingredient information for December 2025. Our <strong className="text-[#D0021B]">Chili's menu with prices</strong> features every item available at <strong>1600+ Chili's restaurant locations</strong> across the United States, updated daily to ensure accuracy.
              </p>

              <p>
                The <strong className="text-[#D0021B]">Chili's menu</strong> offers classic American and Tex-Mex dishes including our famous <Link href="/menu-prices?category=bbq-classics" className="text-[#D0021B] font-semibold hover:underline">Baby Back Ribs</Link> starting at $18.99, signature <Link href="/menu-prices?category=big-mouth-burgers" className="text-[#D0021B] font-semibold hover:underline">Big Mouth Burgers</Link> from $11.49, sizzling <Link href="/menu-prices?category=fajitas" className="text-[#D0021B] font-semibold hover:underline">Fajitas</Link> at $15.49, hand-battered <Link href="/menu-prices?category=chicken-crisper-combos" className="text-[#D0021B] font-semibold hover:underline">Chicken Crispers</Link>, and our incredible <Link href="/menu-prices?category=3-for-me" className="text-[#D0021B] font-semibold hover:underline">3 For Me deal</Link> at just $10.99.
              </p>

              <p>
                Our detailed <strong className="text-[#D0021B]">Chili's menu</strong> includes complete <Link href="/menu-prices" className="text-[#D0021B] font-semibold hover:underline">nutrition information</Link> (calories, protein, carbohydrates, fat, sodium), ingredient lists, allergen warnings, and dietary options for <strong>healthier choices</strong> under 600 calories. Find exclusive <Link href="/coupons" className="text-[#D0021B] font-semibold hover:underline">Chili's coupons</Link> and deals including BOGO appetizers and Kids Eat Free on Tuesdays.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Featured Chili's Menu Items */}
      <section className="section bg-white">
        <div className="container-custom">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-block bg-[#D0021B] text-white px-6 py-2 rounded-full font-bold text-sm mb-4">
              POPULAR FAVORITES
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Featured Chili's Menu Items
            </h2>
            <p className="text-lg text-gray-600">
              Most Loved Items by Our Customers
            </p>
          </div>

          {/* Menu Items Grid - Updated to match Menu Price page design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 3 For Me */}
            <Link
              href="/menu-prices?category=3-for-me"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/3-For-Me/3-piece-Crisper-Combo.jpg"
                  alt="3 For Me"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Calorie Badge - Top Right */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  800 cal
                </div>
                {/* Price Badge - Bottom Right */}
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $10.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  3 For Me
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Choose any appetizer, entree, and drink for an incredible value
                </p>
                {/* Footer Info */}
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Southwestern Egg Rolls */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Southwestern-Eggrolls.jpg"
                  alt="Southwestern Egg Rolls"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  820 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $8.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Southwestern Egg Rolls
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Smoked chicken, black beans, corn, jalapeño Jack cheese, red peppers & spinach
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Boneless Wings */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Boneless-Wings.jpg"
                  alt="Boneless Wings"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  830 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $11.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Boneless Wings
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Crispy breaded chicken breast tossed in your choice of sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Baby Back Ribs - Full Rack */}
            <Link
              href="/menu-prices?category=bbq-classics"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/BBQ-Classics/Baby-Back-Ribs-Full.jpg"
                  alt="Baby Back Ribs - Full Rack"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  890 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $24.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Baby Back Ribs - Full Rack
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Fall off the bone slow-smoked pork ribs basted with our signature BBQ sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Row 2 - Baby Back Ribs Half */}
            <Link
              href="/menu-prices?category=bbq-classics"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/BBQ-Classics/Baby-Back-Ribs-Half.jpg"
                  alt="Baby Back Ribs - Half Rack"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  440 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $18.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Baby Back Ribs - Half Rack
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Half rack of slow-smoked pork ribs basted with BBQ sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Oldtimer Burger */}
            <Link
              href="/menu-prices?category=big-mouth-burgers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Big-Mouth-Burgers/Oldtimer-Burger.jpg"
                  alt="Oldtimer Burger"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  850 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $11.49
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Oldtimer Burger
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Bacon, cheese, lettuce, tomato, onion, pickles, mustard
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Southern Smokehouse Burger */}
            <Link
              href="/menu-prices?category=big-mouth-burgers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Big-Mouth-Burgers/Southern-Smokehouse-Burger.jpg"
                  alt="Southern Smokehouse Burger"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1420 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $13.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Southern Smokehouse Burger
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Bacon, cheddar, BBQ sauce, crispy onion strings, jalapeños
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Cajun Chicken Pasta */}
            <Link
              href="/menu-prices?category=chicken-seafood"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Chicken-&-Seafood/Cajun-Chicken-Pasta.jpg"
                  alt="Cajun Chicken Pasta"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1340 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $14.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Cajun Chicken Pasta
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Penne pasta, Cajun-spiced grilled chicken, sautéed peppers, Alfredo sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3 For Me Combos Section */}
      < section className="section bg-white" >
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              3 For Me Combos – Mix Your Favorites
            </h2>
            <p className="text-lg text-[#D0021B] font-semibold mb-6">
              Combine Your Favorite Portions on One Plate
            </p>
            <p className="text-gray-700 max-w-3xl mx-auto">
              Chili's Roadhouse famous <strong>3 For Me Combos</strong> offers you to <Link href="/menu-prices?category=3-for-me" className="text-[#D0021B] font-semibold hover:underline">combine your favorite portions</Link> on one plate. Each combo is served with your choice of <strong>2 classic entrées</strong> and <strong>loaded sides</strong>. These combinations offer exceptional value and variety, perfect for those who want to satisfy multiple cravings without leaving the table.
            </p>
          </div>

          {/* 3 For Me Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/menu-prices?category=3-for-me"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/3-For-Me/3-piece-Crisper-Combo.jpg"
                  alt="3 For Me"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  800 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $10.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  3 For Me
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Choose appetizer, entree & drink combo
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Southwestern-Eggrolls.jpg"
                  alt="Southwestern Egg Rolls"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  820 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $8.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Southwestern Egg Rolls
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Chicken, black beans, corn, jalapeño Jack
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Boneless-Wings.jpg"
                  alt="Boneless Wings"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  830 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $11.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Boneless Wings
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Buffalo, BBQ, or Sweet Chili sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/menu-prices?category=bbq-classics"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/BBQ-Classics/Baby-Back-Ribs-Full.jpg"
                  alt="Baby Back Ribs - Full Rack"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1090 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $24.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Baby Back Ribs - Full Rack
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Fall-off-the-bone with BBQ sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Row 2 */}
            <Link
              href="/menu-prices?category=bbq-classics"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/BBQ-Classics/Baby-Back-Ribs-Half.jpg"
                  alt="Baby Back Ribs - Half Rack"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  440 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $18.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Baby Back Ribs - Half Rack
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Half rack slow-smoked ribs
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/menu-prices?category=big-mouth-burgers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Big-Mouth-Burgers/Oldtimer-Burger.jpg"
                  alt="Oldtimer Burger"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  850 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $11.49
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Oldtimer Burger
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Bacon, cheese, lettuce, tomato
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/menu-prices?category=big-mouth-burgers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Big-Mouth-Burgers/Southern-Smokehouse-Burger.jpg"
                  alt="Southern Smokehouse Burger"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1420 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $13.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Southern Smokehouse Burger
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Bacon, cheddar, BBQ, crispy onions
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/menu-prices?category=chicken-seafood"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Chicken-&-Seafood/Cajun-Chicken-Pasta.jpg"
                  alt="Cajun Chicken Pasta"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1340 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $14.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Cajun Chicken Pasta
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Penne, grilled chicken, Alfredo sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link href="/menu-prices?category=3-for-me" className="inline-flex items-center justify-center px-10 py-4 bg-[#EE2722] hover:bg-[#C4162E] text-white rounded-full font-bold text-base uppercase tracking-wide border-4 border-[#1A2847] transition-all shadow-xl">
              VIEW ALL 3 FOR ME DEALS →
            </Link>
          </div>
        </div>
      </section >

      {/* Just For Starters - Shareable Appetizers */}
      < section className="section bg-gray-50" >
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Just For Starters – Shareable Appetizers
            </h2>
            <div className="w-20 h-1 bg-[#D0021B] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Southwestern Egg Rolls */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Southwestern-Eggrolls.jpg"
                  alt="Southwestern Egg Rolls"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  820 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $7.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Southwestern Egg Rolls
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Smoked chicken, black beans, corn, jalapeño Jack cheese
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Chips & Salsa */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Chips-&-Salsa.jpg"
                  alt="Chips & Salsa"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  320 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $4.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Chips & Salsa
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Freshly made tortilla chips with house salsa
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Loaded Boneless Wings */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Boneless-Wings.jpg"
                  alt="Loaded Boneless Wings"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  765 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $11.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Loaded Boneless Wings
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Choice of sauce: Buffalo, BBQ, or Sweet Chili
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* White Spinach Queso */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/White-Skillet-Queso.jpg"
                  alt="White Spinach Queso"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  710 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $7.49
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  White Spinach Queso
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Creamy white cheese dip with spinach
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Texas Cheese Fries */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Texas-Cheese-Fries.jpg"
                  alt="Texas Cheese Fries"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1240 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $8.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Texas Cheese Fries
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Loaded with cheddar cheese and jalapeños
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Skillet Queso */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Skillet-Beef-Queso.jpg"
                  alt="Skillet Queso"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1325 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $7.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Skillet Queso
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Spicy cheese dip with beef and pico de gallo
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Triple Dipper */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Featured-Items/Triple-Dipper.jpg"
                  alt="Triple Dipper"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  890 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $12.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Triple Dipper
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Choose any 3 appetizers - Wings, Egg Rolls, Chicken Crispers
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>

            {/* Mozzarella Sticks */}
            <Link
              href="/menu-prices?category=appetizers"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Appetizers/Fried-Mozzarella.jpg"
                  alt="Mozzarella Sticks"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  910 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $7.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Mozzarella Sticks
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Fried mozzarella with marinara sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Details
                  </span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">
                    View
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Country Dinners - Hearty Comfort Food */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Country Dinners – Hearty Comfort Food
            </h2>
            <div className="w-20 h-1 bg-[#D0021B] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Chicken Crispers */}
            <Link
              href="/menu-prices?category=chicken-seafood"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Featured-Items/Crispy-Chicken-Crispers-Combo.jpg"
                  alt="Chicken Crispers"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 left-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                  <span>⭐</span> Popular
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1040 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $13.49
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Chicken Crispers
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Hand-battered chicken tenders seasoned and fried to perfection
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">Details</span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">View &rarr;</span>
                </div>
              </div>
            </Link>

            {/* Margarita Grilled Chicken */}
            <Link
              href="/menu-prices?category=chicken-seafood"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Chicken-&-Seafood/Margarita-Grilled-Chicken.jpg"
                  alt="Margarita Grilled Chicken"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 left-3 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                  <span>⭐</span> Popular
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  730 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $14.49
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Margarita Grilled Chicken
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Marinated chicken breast with garlic lime sauce
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">Details</span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">View &rarr;</span>
                </div>
              </div>
            </Link>

            {/* Cajun Pasta with Chicken */}
            <Link
              href="/menu-prices?category=chicken-seafood"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Chicken-&-Seafood/Cajun-Pasta.jpg"
                  alt="Cajun Pasta with Chicken"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1340 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $14.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Cajun Pasta with Chicken
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Penne pasta with Cajun cream sauce and chicken
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">Details</span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">View &rarr;</span>
                </div>
              </div>
            </Link>

            {/* Country Fried Steak */}
            <Link
              href="/menu-prices?category=entrees"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Steaks/Classic-Sirloin-10oz.jpg"
                  alt="Country Fried Steak"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1180 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $13.49
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Country Fried Steak
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Hand-battered steak with cream gravy
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">Details</span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">View &rarr;</span>
                </div>
              </div>
            </Link>

            {/* Beef Tips */}
            <Link
              href="/menu-prices?category=steaks"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Steaks/Classic-Sirloin-6oz.jpg"
                  alt="Beef Tips"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  960 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $15.49
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Beef Tips
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Sirloin cuts with mushrooms and onions
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">Details</span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">View &rarr;</span>
                </div>
              </div>
            </Link>

            {/* Grilled Sirloin */}
            <Link
              href="/menu-prices?category=steaks"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Steaks/Classic-Sirloin-10oz.jpg"
                  alt="Grilled Sirloin"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  780 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $16.49
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Grilled Sirloin
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  10 oz choice sirloin with seasoning
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">Details</span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">View &rarr;</span>
                </div>
              </div>
            </Link>

            {/* Steak Fajitas */}
            <Link
              href="/menu-prices?category=fajitas"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Fajitas/The-Classics.jpg"
                  alt="Steak Fajitas"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  920 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $16.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Steak Fajitas
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Marinated sirloin with onions and peppers
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">Details</span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">View &rarr;</span>
                </div>
              </div>
            </Link>

            {/* Combo Fajitas */}
            <Link
              href="/menu-prices?category=fajitas"
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-square bg-gray-100 overflow-hidden">
                <Image
                  src="/Fajitas/Pick-Any-2.jpg"
                  alt="Combo Fajitas"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                  1050 cal
                </div>
                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                  $17.99
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                  Combo Fajitas
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  Choice of twin proteins with peppers & onions
                </p>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                  <span className="text-gray-500 flex items-center gap-1">Details</span>
                  <span className="text-[#EE2722] font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">View &rarr;</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section >

      {/* Fall-Off-The-Bone Ribs */}
      < section className="section bg-gray-50" >
        <div className="container-custom">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-amber-700 text-white px-5 py-2 rounded-full font-bold text-sm mb-4">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              AWARD-WINNING BBQ
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Fall-Off-The-Bone Ribs
            </h2>
            <p className="text-lg text-gray-600 mb-2">
              Slow-Cooked for Three Days with Secret Seasoning Blend
            </p>
            <div className="w-20 h-1 bg-[#D0021B] mx-auto"></div>
          </div>

          {/* Description Box */}
          <div className="max-w-4xl mx-auto bg-white border-2 border-gray-200 rounded-lg p-6 mb-8">
            <p className="text-gray-700 leading-relaxed">
              Chili's ribs have earned their legendary status through a meticulous <strong>three-day preparation process</strong>. The ribs are slow-cooked with a unique proprietary blend of seasonings, then finished with the signature BBQ sauce that balances smoky, sweet, and tangy flavors. The result is ribs so tender that the meat <strong>falls off the bone</strong> with minimal effort. Every rib order is served with your choice of two <Link href="/menu-prices?category=sides-sauces" className="text-[#D0021B] font-semibold hover:underline">made-from-scratch sides</Link> and unlimited <Link href="/menu-prices?category=sides-sauces" className="text-[#D0021B] font-semibold hover:underline">fresh-baked rolls</Link>.
            </p>
          </div>

          {/* Ribs Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8">
            <Link
              href="/menu-prices?category=bbq-classics"
              className="group bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-[#D0021B] transition-all hover:shadow-xl flex flex-col md:flex-row"
            >
              <div className="relative w-full md:w-1/3 aspect-[4/3] md:aspect-auto">
                <Image
                  src="/Appetizers/BBQ-Classics/Baby-Back-Ribs-Half.jpg"
                  alt="Half Slab Ribs"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#D0021B] transition-colors">Half Slab Baby Back Ribs</h3>
                <p className="text-gray-600 mb-4 text-sm">Perfect individual portion, slow-smoked and sauced.</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-gray-600 text-sm">900 calories</span>
                  <span className="text-[#D0021B] font-bold text-2xl">$18.99</span>
                </div>
              </div>
            </Link>

            <Link
              href="/menu-prices?category=bbq-classics"
              className="group bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-[#D0021B] transition-all hover:shadow-xl flex flex-col md:flex-row"
            >
              <div className="relative w-full md:w-1/3 aspect-[4/3] md:aspect-auto">
                <Image
                  src="/Appetizers/BBQ-Classics/Baby-Back-Ribs-Full.jpg"
                  alt="Full Slab Ribs"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-xl font-bold mb-2 group-hover:text-[#D0021B] transition-colors">Full Slab Baby Back Ribs</h3>
                <p className="text-gray-600 mb-4 text-sm">Generous full rack for the biggest cravings.</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-gray-600 text-sm">1,450 calories</span>
                  <span className="text-[#D0021B] font-bold text-2xl">$24.99</span>
                </div>
              </div>
            </Link>
          </div>

          {/* View Button */}
          <div className="text-center">
            <Link href="/menu-prices?category=bbq-classics" className="inline-flex items-center justify-center px-10 py-4 bg-[#EE2722] hover:bg-[#C4162E] text-white rounded-full font-bold text-base uppercase tracking-wide border-4 border-[#1A2847] transition-all shadow-xl">
              VIEW RIBS & COMBO MEALS
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
          </div>
        </div>
      </section >

      <HomePageCoupons />
      <ChilisInformation />
      <ChilisCustomization />
      <MealPlannerCTA />
      <ChilisReviews />

    </>
  );
}
