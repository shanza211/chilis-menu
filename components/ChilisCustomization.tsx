import Link from 'next/link';
import { FaLightbulb, FaDollarSign } from 'react-icons/fa';

export default function ChilisCustomization() {
    return (
        <section className="py-16 bg-white">
            <div className="container-custom max-w-5xl">
                {/* Main Heading */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        How to Customize Your Chili's Meal
                    </h2>
                    <p className="text-gray-600 text-base max-w-3xl mx-auto leading-relaxed">
                        Master the art of building your perfect Chili's order! Learn pro tips for customizing your meal to maximize value, flavor, and nutrition. Whether you're ordering in-store, online, or through the app, these expert strategies will transform your Chili's experience.
                    </p>
                </div>

                {/* Two Column Tips */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Smart Ordering Tips */}
                    <div className="bg-white border-2 border-red-800 rounded-lg p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center">
                                <FaLightbulb className="text-white text-lg" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Smart Ordering Tips</h3>
                        </div>
                        <ul className="space-y-2 text-sm text-gray-700">
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span><strong>Ask for extra fajita veggies</strong> – It's free and adds more value</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span><strong>Request side of ranch</strong> – Complimentary and adds great flavor</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span><strong>Mix proteins</strong> – Get half chicken, half steak for variety</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span><strong>Order bowl + tortilla on side</strong> – More food than a burrito</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span><strong>Double wrap</strong> – Ask for two tortillas to prevent spills</span>
                            </li>
                        </ul>
                    </div>

                    {/* Money-Saving Hacks */}
                    <div className="bg-white border-2 border-green-700 rounded-lg p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center">
                                <FaDollarSign className="text-white text-lg" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Money-Saving Hacks</h3>
                        </div>
                        <ul className="space-y-2 text-sm text-gray-700">
                            <li className="flex items-start">
                                <span className="mr-2">$</span>
                                <span><strong>Go veggie or sofritas</strong> – Save $2-3 vs. meat options</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">$</span>
                                <span><strong>Skip guac on protein bowls</strong> – Get free veggies instead</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">$</span>
                                <span><strong>Use the Chili's app</strong> – Earn rewards points on every order</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">$</span>
                                <span><strong>Share a meal</strong> – Bowls with extra everything can feed 2</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">$</span>
                                <span><strong>Check our <Link href="/coupons" className="text-red-600 hover:underline">coupons page</Link></strong> – Active promo codes save $5-10</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Pro Tip Banner */}
                <div className="bg-gradient-to-r from-red-900 to-red-800 rounded-lg p-6 text-center text-white">
                    <h3 className="text-xl font-bold mb-3">Pro Tip: The "Secret" Menu Hack</h3>
                    <p className="text-sm leading-relaxed mb-2">
                        Order a <strong>3 For Me combo</strong> with your protein, get a <strong>side salad on the side (free!)</strong>, and ask for <strong>extra chips and salsa</strong>. You'll have enough for a burrito AND a bowl for the price of one item. This hack can stretch your $11 order into two meals!
                    </p>
                    <p className="text-xs opacity-90">
                        Verified by 300+ customers • Works at all locations
                    </p>
                </div>
            </div>
        </section>
    );
}
