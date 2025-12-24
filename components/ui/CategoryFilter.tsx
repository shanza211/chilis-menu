'use client';

import React from 'react';
import type { MenuCategory } from '@/types';

interface CategoryFilterProps {
    categories: MenuCategory[];
    activeCategory: string;
    onCategoryChange: (slug: string) => void;
    className?: string;
}

export default function CategoryFilter({
    categories,
    activeCategory,
    onCategoryChange,
    className = ''
}: CategoryFilterProps) {
    const allCategories = [
        { id: 'all', name: 'All Menu', slug: 'all' },
        ...categories
    ];

    return (
        <div className={`flex flex-wrap gap-2 md:gap-3 ${className}`}>
            {allCategories.map((category) => {
                const isActive = category.slug === activeCategory;

                return (
                    <button
                        key={category.id}
                        onClick={() => onCategoryChange(category.slug)}
                        className={`
              px-4 md:px-6 py-2 md:py-2.5 rounded-full font-semibold text-sm md:text-base
              transition-all duration-200 whitespace-nowrap
              ${isActive
                                ? 'bg-[#EE2722] text-white shadow-lg scale-105'
                                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-[#EE2722] hover:text-[#EE2722] hover:shadow-md'
                            }
            `}
                    >
                        {category.name}
                    </button>
                );
            })}
        </div>
    );
}
