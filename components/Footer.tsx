import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-[#8B1A1F] to-[#4A0E10] text-white border-t-4 border-[#EE2722]">
            {/* Main Footer Content */}
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
                    {/* Newsletter Section - Left Side */}
                    <div className="lg:col-span-2">
                        {/* Logo */}
                        <div className="mb-6 flex items-center gap-2">
                            <div className="relative w-16 h-16">
                                <Image
                                    src="/chilis-logo.png"
                                    alt="Chili's Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-white font-bold text-2xl">Menu</span>
                        </div>

                        <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
                        <p className="text-gray-400 text-sm mb-6 max-w-sm">
                            Get the latest menu updates, special offers, and food news delivered to your inbox.
                        </p>
                        <form className="max-w-md">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-[#D0021B] placeholder-gray-500 mb-3"
                            />
                            <button
                                type="submit"
                                className="w-full px-8 py-3 bg-[#D0021B] hover:bg-[#A00016] text-white font-bold rounded-lg transition-colors"
                            >
                                SUBSCRIBE
                            </button>
                        </form>
                    </div>

                    {/* Menu Column */}
                    <div>
                        <h4 className="text-base font-bold mb-4 text-white">Menu</h4>
                        <ul className="space-y-2.5">
                            <li>
                                <Link href="/menu-prices" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    All Menus
                                </Link>
                            </li>
                            <li>
                                <Link href="/meal-planner" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Catering Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/menu-prices?category=lunch-favorites" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Lunch Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/menu-prices?category=kids-menu" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Kids Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/menu-prices?category=party-platters" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Catering Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/menu-prices?category=guiltless-grill" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Gluten-Free Menu
                                </Link>
                            </li>
                            <li>
                                <Link href="/menu-prices?category=beverages" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Drink Menu
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h4 className="text-base font-bold mb-4 text-white">Company</h4>
                        <ul className="space-y-2.5">
                            <li>
                                <Link href="/important-blogs" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/coupons" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Gift Cards
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div>
                        <h4 className="text-base font-bold mb-4 text-white">Legal</h4>
                        <ul className="space-y-2.5">
                            <li>
                                <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms-and-conditions" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Cookies Policy
                                </Link>
                            </li>
                        </ul>

                        {/* Official Site Link */}
                        <div className="mt-6">
                            <h5 className="text-sm font-bold mb-2.5 text-[#D0021B]">Official Site</h5>
                            <a
                                href="https://www.chilis.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-white transition-colors text-sm inline-flex items-center gap-1"
                            >
                                Chili's Grill & Bar
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Section - Separator Line */}
                <div className="border-t border-gray-800 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        {/* Left - Logo and Copyright */}
                        <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10">
                                <Image
                                    src="/chilis-logo.png"
                                    alt="Chili's Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-gray-500 text-sm">© 2025 Chili's Menu. All rights reserved.</span>
                        </div>

                        {/* Right - Links and Disclaimer */}
                        <div className="text-gray-500 text-xs">
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2">
                                <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                                <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
                                <Link href="/contact" className="hover:text-white transition-colors">Cookies Policy</Link>
                            </div>
                            <p className="text-gray-600">
                                Chili's Menu is an independent informational website and we are not affiliated with or endorsed by
                                Chili's Grill & Bar or Brinker International. Nutritional information are for reference only.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
