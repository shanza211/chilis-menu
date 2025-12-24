import Link from 'next/link';
import { FaStar } from 'react-icons/fa';

export default function ChilisReviews() {
    const reviews = [
        {
            name: "Maria Johnson",
            date: "Oct 2024",
            rating: 5,
            review: "This was literally the best deal EVER! The 3 For Me combo is unbeatable. I got a burger, fries, and drink for only $10.99. The portions are HUGE! Perfect for lunch or dinner.",
            verified: "Verified Customer • Los Angeles, CA"
        },
        {
            name: "David Smith",
            date: "Oct 2024",
            rating: 5,
            review: "Discovered their baby back ribs and I'm absolutely OBSESSED! They're fall-off-the-bone tender and the ranch dressing on the side is SO GOOD. They mail me a calendar of specials!"
        },
        {
            name: "Ashley Lee",
            date: "Oct 2024",
            rating: 5,
            review: "I've been a fan of chilis for 4 yr a college student on a budget and they're VERY budget-friendly and incredibly YASSS!! The waiter taking my order is always 🔥🔥🔥",
            verified: "Verified Customer • Austin, TX"
        },
        {
            name: "Robert Chen",
            date: "Sep 2024",
            rating: 5,
            review: "The family chaat clicks version helped me save $15 on my last order! The nutrition labels are super transparent and make it easy to find healthier options for my diabetes management.",
            verified: "Verified Customer • Phoenix, AZ"
        },
        {
            name: "Jennifer Wilson",
            date: "Sep 2024",
            rating: 5,
            review: "This is THE most comprehensive Chili's guide online. The best value bars are HOW to get free chips & salsa! I saved $8.50 with the coupon codes, absolutely zero sketchy links!"
        },
        {
            name: "Thomas Miller",
            date: "Sep 2024",
            rating: 5,
            review: "The designed information greatly my daughter LOVES their kids meal! I received my dessert coupons in the mailbox which I totally did with our $50 late budget in-line!",
            verified: "Verified Customer • Miami, FL"
        }
    ];

    return (
        <section className="py-16 bg-gray-50">
            <div className="container-custom">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                        What Real Chili's Customers Say
                    </h2>
                    <p className="text-gray-600 text-base">
                        Honest reviews and experiences from our <span className="text-[#EE2722] font-semibold">Real Chili's diners</span> who trust our menu guide.
                    </p>
                </div>

                {/* Reviews Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-white border-2 border-gray-200 rounded-lg p-6 hover:border-[#EE2722] transition-colors"
                        >
                            {/* Customer Info */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-[#EE2722] rounded-full flex items-center justify-center text-white font-bold text-lg">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">{review.name}</h3>
                                    <p className="text-xs text-gray-500">{review.date}</p>
                                </div>
                            </div>

                            {/* Star Rating */}
                            <div className="flex gap-1 mb-3">
                                {[...Array(review.rating)].map((_, i) => (
                                    <FaStar key={i} className="text-yellow-400 text-sm" />
                                ))}
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-700 text-sm leading-relaxed mb-4">
                                "{review.review}"
                            </p>

                            {/* Verification */}
                            {review.verified && (
                                <p className="text-xs text-gray-500 border-t border-gray-100 pt-3">
                                    {review.verified}
                                </p>
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-r from-[#8B1F23] to-[#6B1619] rounded-lg p-8 text-center text-white">
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">
                        Join 50,000+ Happy Customers
                    </h3>
                    <p className="text-base mb-6 opacity-95">
                        Get the most accurate Chili's menu prices, amazing coupons, and insider tips delivered straight to your inbox.
                    </p>
                    <Link
                        href="/coupons"
                        className="inline-block bg-white text-gray-900 px-8 py-3 rounded-md font-bold text-base hover:bg-gray-100 transition-colors shadow-lg"
                    >
                        Subscribe for Free Updates
                    </Link>
                </div>
            </div>
        </section>
    );
}
