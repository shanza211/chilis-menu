import Link from 'next/link';
import { FaPhoneAlt, FaBook, FaMapMarkerAlt, FaStar } from 'react-icons/fa';

export default function ChilisInformation() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container-custom">
                {/* Main Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                        How to Order & Find Locations
                    </h2>
                    <div className="w-20 h-1 bg-[#EE2722] mx-auto"></div>
                </div>

                {/* Four Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {/* Mobile Ordering */}
                    <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FaPhoneAlt className="text-[#EE2722] text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Mobile Ordering</h3>
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                            Skip the line and order ahead. Download the Chili's app for exclusive rewards and faster checkout.
                        </p>
                        <Link href="/menu-prices" className="text-[#EE2722] font-bold text-sm hover:underline inline-flex items-center gap-1">
                            Order via App <span>→</span>
                        </Link>
                    </div>

                    {/* Order Online */}
                    <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FaBook className="text-[#EE2722] text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Order Online</h3>
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                            Use website or mobile app for convenient curbside pickup, delivery options, and group catering orders.
                        </p>
                        <Link href="/menu-prices" className="text-[#EE2722] font-bold text-sm hover:underline inline-flex items-center gap-1">
                            Order Now <span>→</span>
                        </Link>
                    </div>

                    {/* Locations */}
                    <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FaMapMarkerAlt className="text-[#EE2722] text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">1,600+ Locations</h3>
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                            Find a Chili's location near you across the United States. View hours, directions, and local menu pricing.
                        </p>
                        <Link href="/store-locator" className="text-[#EE2722] font-bold text-sm hover:underline inline-flex items-center gap-1">
                            Store Locator <span>→</span>
                        </Link>
                    </div>

                    {/* Rewards Program */}
                    <div className="bg-white rounded-lg p-8 text-center shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FaStar className="text-[#EE2722] text-2xl" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Rewards Program</h3>
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                            Join for free appetizer, birthday rewards, and exclusive offers. Earn points with every purchase.
                        </p>
                        <Link href="/coupons" className="text-[#EE2722] font-bold text-sm hover:underline inline-flex items-center gap-1">
                            Join Rewards <span>→</span>
                        </Link>
                    </div>
                </div>

                {/* Contact Buttons */}
                <div className="text-center">
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a
                            href="tel:1-800-244547"
                            className="inline-flex items-center justify-center gap-2 bg-[#D81F26] hover:bg-[#B91C22] text-white px-6 py-3 rounded font-bold text-sm transition-colors uppercase"
                        >
                            <FaPhoneAlt className="text-sm" /> 1-800-CHILIS
                        </a>
                        <a
                            href="https://www.chilis.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-white border-2 border-gray-300 text-gray-700 hover:border-gray-400 px-6 py-3 rounded font-bold text-sm transition-all uppercase"
                        >
                            VISIT OFFICIAL WEBSITE <span>↗</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
