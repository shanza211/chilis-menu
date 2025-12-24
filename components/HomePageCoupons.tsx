'use client';

import { useState } from 'react';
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

export default function HomePageCoupons() {
    const [copiedCode, setCopiedCode] = useState('');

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

    const copyCode = async (code: string) => {
        try {
            await navigator.clipboard.writeText(code);
            setCopiedCode(code);
            setTimeout(() => setCopiedCode(''), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    return (
        <section className="py-16 bg-white border-t border-gray-100">
            <div className="container-custom">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Get Exclusive Chili's Deals and Coupons</h2>
                <p className="text-center text-gray-700 mb-12">
                    <span className="font-semibold text-[#EE2722]">VERIFIED CODES</span> for <Link href="/menu-prices" className="text-[#EE2722] font-semibold hover:underline">Chili's menu</Link>. Use these codes for <span className="text-[#EE2722] font-semibold">burgers</span>, <span className="text-[#EE2722] font-semibold">fajitas</span>, and <span className="text-[#EE2722] font-semibold">catering orders</span>.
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
                <div className="text-center mt-12">
                    <Link href="/coupons" className="px-8 py-3 bg-[#EE2722] text-white font-bold rounded-full hover:bg-[#C4162E] transition-colors">
                        View All 20+ Coupons
                    </Link>
                </div>
            </div>
        </section>
    );
}
