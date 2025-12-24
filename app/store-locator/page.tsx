import { Metadata } from 'next';
import Link from 'next/link';
import { FaMapMarkerAlt, FaPhone, FaClock, FaDirections } from 'react-icons/fa';

export const metadata: Metadata = {
    title: "Chili's Store Locator - Find a Chili's Near You | Locations & Hours",
    description: "Find your nearest Chili's Grill & Bar location. Get directions, store hours, phone numbers, and more. Over 1,600 locations nationwide.",
};

export default function StoreLocatorPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[#EE2722] via-[#D0021B] to-[#A00016] py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        Find a Chili's Near You
                    </h1>
                    <p className="text-white text-lg max-w-3xl mx-auto leading-relaxed">
                        Discover your nearest Chili's location, get directions, store hours, and contact information. Over 1,600 restaurants serving delicious food across the United States.
                    </p>
                </div>
            </section>

            {/* Search Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-xl shadow-lg p-8 border-2 border-[#EE2722]">
                            <h2 className="text-2xl font-bold mb-6 text-center">Search for Chili's Locations</h2>

                            {/* Search Box */}
                            <div className="flex flex-col md:flex-row gap-4 mb-6">
                                <input
                                    type="text"
                                    placeholder="Enter your city, state, or ZIP code"
                                    className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EE2722] focus:border-transparent text-lg"
                                />
                                <button className="px-8 py-4 bg-[#EE2722] hover:bg-[#C4162E] text-white rounded-lg font-bold text-lg uppercase transition-all shadow-md hover:shadow-lg">
                                    <FaMapMarkerAlt className="inline mr-2" />
                                    Find Locations
                                </button>
                            </div>

                            <div className="text-center">
                                <button className="text-[#EE2722] font-semibold hover:underline">
                                    <FaMapMarkerAlt className="inline mr-1" />
                                    Use My Current Location
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular Cities Section */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl font-bold text-center mb-8">Popular Chili's Locations</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Sample Location Cards */}
                            {[
                                { city: "New York, NY", count: "50+", address: "Multiple locations across NYC" },
                                { city: "Los Angeles, CA", count: "45+", address: "Serving the greater LA area" },
                                { city: "Chicago, IL", count: "30+", address: "Chicagoland locations" },
                                { city: "Houston, TX", count: "35+", address: "Houston metro area" },
                                { city: "Phoenix, AZ", count: "25+", address: "Phoenix and surrounding cities" },
                                { city: "Dallas, TX", count: "40+", address: "Dallas-Fort Worth area" },
                            ].map((location) => (
                                <div key={location.city} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow border border-gray-200">
                                    <div className="flex items-start justify-between mb-3">
                                        <div>
                                            <h3 className="text-xl font-bold text-[#EE2722] mb-2">{location.city}</h3>
                                            <p className="text-gray-600 text-sm">{location.address}</p>
                                        </div>
                                        <span className="bg-[#EE2722] text-white px-3 py-1 rounded-full text-sm font-bold">
                                            {location.count}
                                        </span>
                                    </div>
                                    <button className="w-full mt-4 px-4 py-2 border-2 border-[#EE2722] text-[#EE2722] hover:bg-[#EE2722] hover:text-white rounded-lg font-bold transition-all">
                                        View Locations
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl font-bold text-center mb-8">What You'll Find</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div className="text-center p-6 bg-gray-50 rounded-xl">
                                <div className="w-16 h-16 bg-[#EE2722] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FaMapMarkerAlt className="text-white text-2xl" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Store Address</h3>
                                <p className="text-gray-600 text-sm">Get exact address and directions to your nearest Chili's</p>
                            </div>

                            <div className="text-center p-6 bg-gray-50 rounded-xl">
                                <div className="w-16 h-16 bg-[#EE2722] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FaClock className="text-white text-2xl" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Store Hours</h3>
                                <p className="text-gray-600 text-sm">Check opening and closing times for each location</p>
                            </div>

                            <div className="text-center p-6 bg-gray-50 rounded-xl">
                                <div className="w-16 h-16 bg-[#EE2722] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FaPhone className="text-white text-2xl" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Contact Info</h3>
                                <p className="text-gray-600 text-sm">Call ahead for reservations or takeout orders</p>
                            </div>

                            <div className="text-center p-6 bg-gray-50 rounded-xl">
                                <div className="w-16 h-16 bg-[#EE2722] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FaDirections className="text-white text-2xl" />
                                </div>
                                <h3 className="font-bold text-lg mb-2">Get Directions</h3>
                                <p className="text-gray-600 text-sm">One-click directions via Google Maps</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-br from-[#EE2722] to-[#A00016] py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Can't Find a Location?
                    </h2>
                    <p className="text-white text-lg mb-6 max-w-2xl mx-auto">
                        Visit the official Chili's website or call customer service for the most up-to-date location information.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/menu-prices"
                            className="inline-flex items-center justify-center px-10 py-4 bg-white hover:bg-gray-100 text-[#EE2722] rounded-full font-bold text-base uppercase tracking-wide transition-all shadow-xl"
                        >
                            View Menu & Prices
                        </Link>
                        <Link
                            href="/coupons"
                            className="inline-flex items-center justify-center px-10 py-4 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-full font-bold text-base uppercase tracking-wide transition-all shadow-xl"
                        >
                            See Current Deals
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
