'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { MenuItem } from '@/types';

interface MenuGridProps {
    items: MenuItem[];
}

export default function MenuGrid({ items }: MenuGridProps) {
    if (!items || items.length === 0) {
        return null;
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => {
                const imageUrl = item.featuredImage?.node?.sourceUrl || '/images/placeholder-menu-item.jpg';
                const price = item.menuItemFields?.price;
                const calories = item.menuItemFields?.calories;
                const sizes = item.menuItemFields?.sizes;

                return (
                    <Link
                        key={item.id}
                        href={`/menu/${item.slug}`}
                        className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                        {/* Image Container */}
                        <div className="relative aspect-square bg-gray-100 overflow-hidden">
                            <Image
                                src={imageUrl}
                                alt={item.title}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                            />

                            {/* Calorie Badge - Top Right */}
                            {calories && (
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                                    {calories} cal
                                </div>
                            )}

                            {/* Price Badge - Bottom Right */}
                            {(price || sizes) && (
                                <div className="absolute bottom-3 right-3 bg-[#EE2722] text-white px-4 py-2 rounded-lg font-bold shadow-lg">
                                    {sizes && sizes.length > 0 ? (
                                        <span className="text-sm">From ${sizes[0].price}</span>
                                    ) : (
                                        <span>${price}</span>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="p-5">
                            <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                                {item.title}
                            </h3>

                            {item.excerpt && (
                                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                                    {item.excerpt}
                                </p>
                            )}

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
                );
            })}
        </div>
    );
}
