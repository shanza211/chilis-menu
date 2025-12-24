'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navigation = [
        { name: 'HOME', href: '/' },
        { name: 'MENU & PRICE', href: '/menu-prices' },
        { name: 'MEAL PLANNER', href: '/meal-planner' },
        { name: 'STORE LOCATOR', href: '/store-locator' },
        { name: 'IMPORTANT BLOG', href: '/important-blogs' },
        { name: 'COUPONS', href: '/coupons' },
        { name: 'CONTACT', href: '/contact' },
    ];

    const menuCategories = [
        { name: '3 FOR ME', href: '/menu-prices?category=3-for-me' },
        { name: 'APPETIZERS', href: '/menu-prices?category=appetizers' },
        { name: 'BBQ CLASSICS', href: '/menu-prices?category=bbq-classics' },
        { name: 'BEVERAGES', href: '/menu-prices?category=beverages' },
        { name: 'BURGERS', href: '/menu-prices?category=big-mouth-burgers' },
        { name: 'BOWLS', href: '/menu-prices?category=bowls-quesadillas' },
        { name: 'CHICKEN & SEAFOOD', href: '/menu-prices?category=chicken-seafood' },
        { name: 'CHICKEN CRISPERS', href: '/menu-prices?category=chicken-crisper-combos' },
        { name: 'DESSERTS', href: '/menu-prices?category=desserts' },
        { name: 'FAJITAS', href: '/menu-prices?category=fajitas' },
        { name: 'GUILTLESS GRILL', href: '/menu-prices?category=guiltless-grill' },
        { name: 'KIDS MENU', href: '/menu-prices?category=kids-menu' },
        { name: 'LUNCH', href: '/menu-prices?category=lunch-favorites' },
        { name: 'STEAKS', href: '/menu-prices?category=steaks' },
        { name: 'SIDES', href: '/menu-prices?category=sides-sauces' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            {/* Top Navigation Bar - White Background */}
            <nav className="border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="relative w-10 h-10">
                                <Image
                                    src="/chilis-logo.png"
                                    alt="Chili's Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-xl font-bold text-[#1A1A1A]">Chili's Menu</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-6">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-sm font-semibold text-gray-700 hover:text-[#EE2722] transition-colors uppercase tracking-wide"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>

                        {/* Action Buttons - Desktop */}
                        <div className="hidden lg:flex items-center gap-3">
                            <Link
                                href="/coupons"
                                className="inline-flex items-center justify-center px-6 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-full font-bold text-sm uppercase tracking-wide transition-all shadow-md hover:shadow-lg"
                            >
                                SEE DEALS
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden text-2xl text-gray-700 hover:text-[#EE2722] transition-colors"
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {isMenuOpen && (
                        <div className="lg:hidden py-4 animate-slide-down border-t border-gray-100">
                            <div className="flex flex-col space-y-3">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="text-sm font-semibold text-gray-700 hover:text-[#EE2722] py-2 uppercase"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                                <Link
                                    href="/coupons"
                                    className="inline-flex items-center justify-center px-6 py-2.5 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-full font-bold text-sm uppercase transition-all mt-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    SEE DEALS
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </nav>

            {/* Secondary Menu Bar - Red Background (Chili's Categories) */}
            <div className="bg-[#C41E2E] border-t border-[#A01826]">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar py-2.5">
                        {menuCategories.map((category) => (
                            <Link
                                key={category.name}
                                href={category.href}
                                className="flex-shrink-0 px-4 py-1.5 text-white hover:bg-[#A01826] font-bold text-xs transition-colors whitespace-nowrap rounded"
                            >
                                {category.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </header>
    );
};

export default Header;
