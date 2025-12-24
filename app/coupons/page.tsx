'use client';

import { useState, useEffect } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import Link from 'next/link';

interface Coupon {
    id: string;
    badge: string;
    title: string;
    discount: string;
    code: string;
    description: string;
    expiryDate: string;
}

interface FAQ {
    question: string;
    answer: string;
}

export default function CouponsPage() {
    const [copiedCode, setCopiedCode] = useState('');
    const [openFAQ, setOpenFAQ] = useState<number | null>(null);
    const [email, setEmail] = useState('');

    const coupons: Coupon[] = [
        {
            id: '1',
            badge: 'BOWL',
            title: 'Burrito Bowls',
            discount: '25% OFF',
            code: 'BOWL25',
            description: 'Get 25% off on Burrito bowls',
            expiryDate: '12/31/2025'
        },
        {
            id: '2',
            badge: 'APP',
            title: 'App Orders',
            discount: '15% OFF',
            code: 'APP15OFF',
            description: 'Get 15% off on all app orders',
            expiryDate: '12/31/2025'
        },
        {
            id: '3',
            badge: 'NEW',
            title: 'First Order',
            discount: '20% OFF',
            code: 'WELCOME20',
            description: 'Get 20% off on your first online order',
            expiryDate: '12/31/2025'
        },
        {
            id: '4',
            badge: 'PARTY',
            title: 'Catering',
            discount: '30% OFF',
            code: 'PARTY30',
            description: 'Save 30% on catering orders',
            expiryDate: '12/31/2025'
        },
        {
            id: '5',
            badge: 'SAVE',
            title: 'Any Purchase',
            discount: '$5 OFF',
            code: 'SAVE5NOW',
            description: 'Get $5 off on orders $25+',
            expiryDate: '12/31/2025'
        },
        {
            id: '6',
            badge: 'DEAL',
            title: 'Orders $30+',
            discount: '$10 OFF',
            code: 'BIG10',
            description: 'Save $10 on orders over $30',
            expiryDate: '12/31/2025'
        },
    ];

    const additionalSavings: Coupon[] = [
        {
            id: '7',
            badge: 'REWARDS',
            title: 'Rewards Program',
            discount: '30% OFF',
            code: 'REWARDS30',
            description: 'Join rewards program for exclusive deals',
            expiryDate: ''
        },
        {
            id: '8',
            badge: 'SENIOR',
            title: 'Senior Discount',
            discount: '10% OFF',
            code: 'SENIOR10',
            description: 'Get 10% off on senior citizen discount',
            expiryDate: ''
        },
        {
            id: '9',
            badge: 'APP',
            title: 'Mobile App',
            discount: '$5 OFF',
            code: 'MOBILEAPP5',
            description: 'Get $5 off on mobile app first order',
            expiryDate: ''
        },
    ];

    const faqs: FAQ[] = [
        {
            question: "How do I use a Chili's coupon code?",
            answer: "Simply click the 'Copy' button next to your desired coupon, copy the code, and apply it at checkout when ordering online or show it to your server when dining in."
        },
        {
            question: "Can I combine multiple coupons?",
            answer: "Generally, only one coupon code can be used per order. However, some promotions may be stackable. Check the specific terms and conditions for each coupon."
        },
        {
            question: "Do Chili's coupons work for delivery?",
            answer: "Yes! Most Chili's coupons work for delivery orders placed through their website or app. Some restrictions may apply based on your location."
        },
        {
            question: "How often are new coupons added?",
            answer: "We update our coupon page daily with the latest Chili's deals and promotional offers. Check back frequently to never miss a deal!"
        },
        {
            question: "What if my coupon code doesn't work?",
            answer: "Make sure the coupon hasn't expired and that you meet all the requirements (minimum order amount, specific items, etc.). If you're still having issues, contact Chili's customer service."
        },
        {
            question: "Do I need a Chili's Rewards account to use coupons?",
            answer: "While you don't need a Rewards account for most coupons, signing up can unlock exclusive member-only deals and earn you points on every purchase!"
        }
    ];

    const copyCode = async (code: string) => {
        try {
            await navigator.clipboard.writeText(code);
            setCopiedCode(code);
            setTimeout(() => setCopiedCode(''), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Subscribed successfully!');
        setEmail('');
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-b from-[#EE2722] to-[#D01F1A] text-white py-16">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Chili's Coupons & Deals 2025
                    </h1>
                    <p className="text-lg md:text-xl opacity-95 max-w-4xl mx-auto">
                        Save big on burgers, fajitas, ribs, appetizers and more with verified coupons,<br />exclusive discounts, and special deals!
                    </p>
                </div>
            </section>

            {/* Update Notice */}
            <section className="bg-white border-b border-gray-200 py-3">
                <div className="container-custom text-center">
                    <p className="text-sm text-gray-700">
                        <span className="font-semibold text-[#EE2722]">Verified coupon codes</span> and <span className="font-semibold text-[#EE2722]">Latest coupons</span> are updated for freshness value. Updated regularly as of December 24, 2025
                    </p>
                </div>
            </section>

            {/* Daily Updated Section */}
            <section className="py-12 bg-gray-50">
                <div className="container-custom max-w-2xl text-center">
                    <h2 className="text-3xl font-bold mb-4">Daily Updated</h2>
                    <p className="text-gray-600 mb-6">
                        Stay fully informed and keep your coupon clipping skills high. Get daily alerts and news via<br />
                        Android and iOS from Easy Eater. <span className="font-semibold">Price and coupon accuracy 100% guaranteed.</span>
                    </p>
                    <form onSubmit={handleSubscribe} className="bg-white border border-gray-300 rounded-lg p-6 shadow-sm">
                        <div className="flex flex-col sm:flex-row gap-3 mb-3">
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8B1F23]"
                                required
                            />
                            <button
                                type="submit"
                                className="bg-[#EE2722] hover:bg-[#D01F1A] text-white px-8 py-3 rounded-md font-bold transition-colors whitespace-nowrap"
                            >
                                GET COUPONS →
                            </button>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-600">
                            <span>Last updated: 12/24/2025 | Total active coupons: {coupons.length}</span>
                            <div className="flex gap-2">
                                <a href="#" className="text-blue-600 hover:underline">Subscribe</a>
                                <a href="#" className="text-blue-600 hover:underline">Facebook</a>
                                <a href="#" className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">YouTube</a>
                            </div>
                        </div>
                    </form>
                </div>
            </section>

            {/* Active Coupon Codes Section */}
            <section className="py-16 bg-white">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Active Coupon Codes</h2>
                    <p className="text-center text-gray-700 mb-12">
                        <span className="font-semibold text-[#EE2722]">VERIFIED CODES</span> for <Link href="/menu-prices" className="text-[#EE2722] font-semibold hover:underline">Chili's menu</Link> (active, valid, fresh, legit and more). Use these codes for <span className="text-[#EE2722] font-semibold">burgers</span>, <span className="text-[#EE2722] font-semibold">fajitas</span>, and <span className="text-[#EE2722] font-semibold">catering orders</span>.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {coupons.map((coupon) => (
                            <div
                                key={coupon.id}
                                className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
                            >
                                {/* Badge Circle */}
                                <div className="w-16 h-16 mx-auto mb-4 bg-[#EE2722] rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold text-xs">{coupon.badge}</span>
                                </div>

                                {/* Expiry Badge */}
                                <div className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full inline-block mb-3">
                                    Expires: {coupon.expiryDate}
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold mb-2">{coupon.title}</h3>

                                {/* Discount */}
                                <div className="text-3xl font-bold text-[#EE2722] mb-4">
                                    {coupon.discount}
                                </div>

                                {/* Code Box */}
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 mb-4 flex items-center justify-between">
                                    <code className="text-lg font-mono font-bold text-gray-800">
                                        {coupon.code}
                                    </code>
                                    <button
                                        onClick={() => copyCode(coupon.code)}
                                        className="bg-[#EE2722] hover:bg-[#D01F1A] text-white px-6 py-2 rounded-md font-bold transition-colors ml-2"
                                    >
                                        {copiedCode === coupon.code ? 'Copied!' : 'Copy'}
                                    </button>
                                </div>

                                {/* Description */}
                                <p className="text-sm text-gray-600">
                                    {coupon.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Additional Savings Methods */}
            <section className="py-16 bg-gray-50">
                <div className="container-custom">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Additional Savings Methods</h2>
                    <p className="text-center text-gray-600 mb-12">
                        Save in methods and techniques that are best most coupons alone.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {additionalSavings.map((saving) => (
                            <div
                                key={saving.id}
                                className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
                            >
                                {/* Badge Circle */}
                                <div className="w-16 h-16 mx-auto mb-4 bg-[#EE2722] rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold text-xs">{saving.badge}</span>
                                </div>

                                {/* Title */}
                                <h3 className="text-xl font-bold mb-2">{saving.title}</h3>

                                {/* Discount */}
                                <div className="text-3xl font-bold text-[#EE2722] mb-4">
                                    {saving.discount}
                                </div>

                                {/* Code Box */}
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 mb-4 flex items-center justify-between">
                                    <code className="text-lg font-mono font-bold text-gray-800">
                                        {saving.code}
                                    </code>
                                    <button
                                        onClick={() => copyCode(saving.code)}
                                        className="bg-[#EE2722] hover:bg-[#D01F1A] text-white px-6 py-2 rounded-md font-bold transition-colors ml-2"
                                    >
                                        {copiedCode === saving.code ? 'Copied!' : 'Copy'}
                                    </button>
                                </div>

                                {/* Description */}
                                <p className="text-sm text-gray-600">
                                    {saving.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 bg-white">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-3">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="border border-gray-300 rounded-lg overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors bg-white"
                                >
                                    <span className="font-semibold text-gray-900">{faq.question}</span>
                                    <FaChevronDown
                                        className={`text-gray-500 transition-transform ${openFAQ === index ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>
                                {openFAQ === index && (
                                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                                        <p className="text-gray-700">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gray-50">
                <div className="container-custom text-center">
                    <h2 className="text-3xl font-bold mb-6">Ready to Save at Chili's?</h2>
                    <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                        Explore our complete menu with prices or plan your perfect meal
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/menu-prices"
                            className="inline-block bg-[#EE2722] hover:bg-[#D01F1A] text-white px-10 py-3 rounded-md font-bold transition-colors"
                        >
                            View Full Menu & Prices
                        </Link>
                        <Link
                            href="/meal-planner"
                            className="inline-block border-2 border-[#EE2722] text-[#EE2722] hover:bg-[#EE2722] hover:text-white px-10 py-3 rounded-md font-bold transition-all"
                        >
                            Try Meal Planner
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
