'use client';

import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';

const menuCategories = [
    { name: '3 For Me', slug: '3-for-me' },
    { name: 'Appetizers', slug: 'appetizers' },
    { name: 'BBQ Classics', slug: 'bbq-classics' },
    { name: 'Beverages', slug: 'beverages' },
    { name: 'Burgers', slug: 'burgers' },
    { name: 'Bowls', slug: 'bowls' },
    { name: 'Chicken & Seafood', slug: 'chicken-seafood' },
    { name: 'Chicken Crispers', slug: 'chicken-crispers' },
    { name: 'Desserts', slug: 'desserts' },
    { name: 'Fajitas', slug: 'fajitas' },
    { name: 'Guiltless Grill', slug: 'guiltless-grill' },
    { name: 'Kids Menu', slug: 'kids-menu' },
    { name: 'Lunch', slug: 'lunch' },
    { name: 'Salads', slug: 'salads' },
    { name: 'Soups & Chili', slug: 'soups-chili' },
    { name: 'Steaks', slug: 'steaks' },
    { name: 'Quesadillas', slug: 'quesadillas' },
    { name: 'Sandwiches', slug: 'sandwiches' },
    { name: 'Sides & Sauces', slug: 'sides-sauces' },
    { name: 'To-Go Alcohol', slug: 'to-go-alcohol' },
];

export default function ScrollingMenuBar() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current;
        if (!scrollContainer) return;

        let animationId: number;
        let scrollPosition = 0;
        const scrollSpeed = 0.5; // pixels per frame

        const animate = () => {
            if (!isPaused && scrollContainer) {
                scrollPosition += scrollSpeed;

                // Reset scroll when reaching the end of the first set
                if (scrollPosition >= scrollContainer.scrollWidth / 2) {
                    scrollPosition = 0;
                }

                scrollContainer.scrollLeft = scrollPosition;
            }
            animationId = requestAnimationFrame(animate);
        };

        animationId = requestAnimationFrame(animate);

        return () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
        };
    }, [isPaused]);

    // Duplicate categories for seamless loop
    const duplicatedCategories = [...menuCategories, ...menuCategories];

    return (
        <div className="bg-[#EE2722] py-3 overflow-hidden border-b-2 border-white/20">
            <div
                ref={scrollContainerRef}
                className="flex gap-4 overflow-x-hidden whitespace-nowrap"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                style={{ scrollBehavior: 'auto' }}
            >
                {duplicatedCategories.map((category, index) => (
                    <Link
                        key={`${category.slug}-${index}`}
                        href={`/menu-prices#${category.slug}`}
                        className="inline-flex items-center px-6 py-2 bg-white hover:bg-[#1A2847] text-[#EE2722] hover:text-white rounded-full font-bold text-sm transition-all whitespace-nowrap flex-shrink-0"
                    >
                        {category.name}
                    </Link>
                ))}
            </div>
        </div>
    );
}
