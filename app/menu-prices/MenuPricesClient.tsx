'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchBar from '@/components/ui/SearchBar';
import CategoryFilter from '@/components/ui/CategoryFilter';
import MenuGrid from '@/components/menu/MenuGrid';
import type { MenuItem, MenuCategory } from '@/types';
import { chilisCategories, chilisMenuItems } from '@/lib/chilis-menu-data';

export default function MenuPricesClient() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const categoryParam = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState(categoryParam || 'all');

  const handleCategoryChange = useCallback((slug: string) => {
    setActiveCategory(slug);

    if (slug !== 'all') {
      setTimeout(() => {
        const categorySection = document.getElementById(slug);
        if (categorySection) {
          const yOffset = -120;
          const y = categorySection.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    } else {
      setTimeout(() => {
        const menuContent = document.getElementById('menu-items-section');
        if (menuContent) {
          const yOffset = -120;
          const y = menuContent.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  const categories: MenuCategory[] = chilisCategories.map(cat => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
  }));

  const menuItems: MenuItem[] = chilisMenuItems.map(item => ({
    ...item,
    title: item.name,
    excerpt: item.description,
    menuCategories: {
      nodes: [{ slug: item.category }]
    },
    featuredImage: {
      node: {
        sourceUrl: item.image,
        altText: item.name
      }
    },
    menuItemFields: {
      price: item.price,
      calories: item.calories
    }
  }));

  useEffect(() => {
    const newCategoryParam = searchParams.get('category');

    if (newCategoryParam && newCategoryParam !== activeCategory) {
      setActiveCategory(newCategoryParam);

      setTimeout(() => {
        const categorySection = document.getElementById(newCategoryParam);
        if (categorySection) {
          const yOffset = -120;
          const y = categorySection.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  }, [searchParams]);

  const groupedItems = useMemo(() => {
    const groups: { [key: string]: MenuItem[] } = {};

    menuItems.forEach(item => {
      const categorySlug = item.menuCategories?.nodes[0]?.slug || 'other';
      if (!groups[categorySlug]) {
        groups[categorySlug] = [];
      }
      groups[categorySlug].push(item);
    });

    return groups;
  }, [menuItems]);

  const filteredGroups = useMemo(() => {
    const filtered: { [key: string]: MenuItem[] } = {};

    Object.keys(groupedItems).forEach(categorySlug => {
      if (activeCategory !== 'all' && categorySlug !== activeCategory) {
        return;
      }

      const items = groupedItems[categorySlug].filter(
        (item) =>
          !searchQuery ||
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.excerpt?.toLowerCase().includes(searchQuery.toLowerCase())
      );

      if (items.length > 0) {
        filtered[categorySlug] = items;
      }
    });

    return filtered;
  }, [groupedItems, searchQuery, activeCategory]);

  const totalItems = Object.values(filteredGroups).reduce((sum, items) => sum + items.length, 0);

  return (
    <section className="bg-gray-50 pt-12 md:pt-16 pb-12 md:pb-16" id="menu-content">
      <div className="container-custom">
        {/* Search */}
        <div className="mb-8">
          <SearchBar
            onSearch={setSearchQuery}
            placeholder="Search Chili's menu items..."
            className="max-w-2xl mx-auto"
          />
        </div>

        {/* Category Filter Bar */}
        <div className="mb-12">
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
            className="justify-center"
          />
          {activeCategory !== 'all' && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                Showing <span className="font-semibold text-[#EE2722]">
                  {categories.find(c => c.slug === activeCategory)?.name || activeCategory}
                </span> only
                {' • '}
                <button
                  onClick={() => handleCategoryChange('all')}
                  className="text-[#EE2722] hover:text-[#C4162E] underline"
                >
                  View all categories
                </button>
              </p>
            </div>
          )}
        </div>

        {/* Results Count */}
        {(searchQuery || activeCategory !== 'all') && (
          <div className="mb-6 text-center">
            <p className="text-gray-600">
              Showing {totalItems} item{totalItems !== 1 ? 's' : ''}
              {activeCategory !== 'all' && (
                <span className="ml-1">
                  in <span className="font-semibold">{categories.find(c => c.slug === activeCategory)?.name}</span>
                </span>
              )}
            </p>
          </div>
        )}

        {/* Menu Items Grouped by Category */}
        <div id="menu-items-section" className="space-y-12 md:space-y-16">
          {categories.map(category => {
            const items = filteredGroups[category.slug];
            if (!items || items.length === 0) return null;

            return (
              <div key={category.id} id={category.slug} className="transition-all duration-300 scroll-mt-32">
                <div className="mb-6 md:mb-8 text-center">
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2 md:mb-3">
                    {category.name}
                  </h2>
                  <div className="h-1 w-16 md:w-20 bg-[#EE2722] rounded mx-auto"></div>
                </div>

                <MenuGrid items={items} />
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {totalItems === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-4">
              No menu items found matching your search.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="text-[#EE2722] hover:text-[#C4162E] font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
