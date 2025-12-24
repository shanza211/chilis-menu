'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaUtensils, FaChartLine, FaFileDownload, FaStar, FaTrash } from 'react-icons/fa';

// Menu items for planner
const menuItems = [
    { id: 1, name: '3 For Me', price: 10.99, calories: 800, category: '3 For Me', popular: true },
    { id: 2, name: 'Southwestern Egg Rolls', price: 8.99, calories: 820, category: 'Appetizers', popular: true },
    { id: 3, name: 'Baby Back Ribs', price: 24.99, calories: 890, category: 'BBQ Classics' },
    { id: 4, name: 'Big Mouth Burger', price: 11.49, calories: 1270, category: 'Burgers' },
    { id: 5, name: 'Cajun Chicken Pasta', price: 14.99, calories: 1340, category: 'Chicken & Seafood' },
    { id: 6, name: 'Chicken Crispers', price: 13.49, calories: 1040, category: 'Appetizers' },
    { id: 7, name: 'Classic Chicken Fajitas', price: 16.99, calories: 540, category: 'Fajitas' },
    { id: 8, name: 'Molten Chocolate Cake', price: 7.99, calories: 1170, category: 'Desserts' },
];

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

type MenuItem = {
    id: number;
    name: string;
    price: number;
    calories: number;
    category: string;
    popular?: boolean;
};

type WeeklyMeals = {
    [day: string]: {
        [mealType: string]: MenuItem;
    };
};

export default function MealPlannerPage() {
    const [budget, setBudget] = useState(100);
    const [weeklyMeals, setWeeklyMeals] = useState<WeeklyMeals>({});
    const [totalSpent, setTotalSpent] = useState(0);
    const [totalCalories, setTotalCalories] = useState(0);

    const addMealToDay = (day: string, mealType: string, item: MenuItem) => {
        setWeeklyMeals(prev => ({
            ...prev,
            [day]: {
                ...prev[day],
                [mealType]: item
            }
        }));
    };

    const removeMeal = (day: string, mealType: string) => {
        setWeeklyMeals(prev => {
            const updated = { ...prev };
            if (updated[day]) {
                delete updated[day][mealType];
            }
            return updated;
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section - Red */}
            <section className="bg-gradient-to-br from-[#EE2722] via-[#D0021B] to-[#A00016] py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                        Chili's Meal Planner
                    </h1>
                    <p className="text-white text-base md:text-lg max-w-4xl mx-auto leading-relaxed">
                        Customize your favorite items from Chili's menu including Baby Back Ribs, Burgers, Fajitas, and more. Track calories, nutrition, and budget— then get beautiful PDF meal plans delivered to your email.
                    </p>
                </div>
            </section>

            {/* Introduction Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#1A1A1A]">
                            Chili's Meal Planner - Plan Your Perfect Week
                        </h2>
                        <p className="text-gray-700 mb-4 leading-relaxed">
                            Welcome to the ultimate <strong className="text-[#EE2722]">Chili's Meal Planner</strong> – your free tool to customize, organize, and optimize your <strong className="text-[#EE2722]">Chili's dining experience!</strong> Whether you're meal prepping for the week, planning family dinners, or tracking your nutrition goals, our interactive planner makes it effortless.
                        </p>
                        <p className="text-gray-700 mb-6 leading-relaxed">
                            Customize your favorite Chili's items including <strong className="text-[#EE2722]">3 For Me, Big Mouth Burgers, Fajitas, Baby Back Ribs,</strong> and <strong className="text-[#EE2722]">Appetizers.</strong> Track nutrition and budget in real-time, then export your meal plan as PDF or email.
                        </p>

                        {/* Why Choose Our Meal Planner - Red Box */}
                        <div className="bg-gradient-to-br from-[#EE2722] to-[#C4162E] rounded-xl p-8 text-white mb-8">
                            <h3 className="text-2xl font-bold mb-6">Why Choose Our Meal Planner?</h3>

                            {/* 3 Main Features */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="bg-white text-[#EE2722] w-8 h-8 rounded-full flex items-center justify-center font-bold">1</div>
                                        <h4 className="font-bold">Browse the Menu</h4>
                                    </div>
                                    <p className="text-sm text-white/90">Click on any Chili's menu item to add to your meal plan</p>
                                </div>

                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="bg-white text-[#EE2722] w-8 h-8 rounded-full flex items-center justify-center font-bold">2</div>
                                        <h4 className="font-bold">Customize & Track</h4>
                                    </div>
                                    <p className="text-sm text-white/90">Adjust quantities and watch real-time calories, protein, and price calculations</p>
                                </div>

                                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="bg-white text-[#EE2722] w-8 h-8 rounded-full flex items-center justify-center font-bold">3</div>
                                        <h4 className="font-bold">Export Your Plan</h4>
                                    </div>
                                    <p className="text-sm text-white/90">Save as PDF, email your meal plan, or compare combinations for best value</p>
                                </div>
                            </div>

                            {/* Key Features List */}
                            <div className="border-t border-white/20 pt-6">
                                <h4 className="font-bold mb-4">Key Features:</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-white">✓</span>
                                        <span className="text-sm">100% Free - No signup required</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white">✓</span>
                                        <span className="text-sm">Real-time calorie & price tracking</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white">✓</span>
                                        <span className="text-sm">Drag & drop meal planning</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white">✓</span>
                                        <span className="text-sm">PDF export & email delivery</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white">✓</span>
                                        <span className="text-sm">Complete nutrition information</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white">✓</span>
                                        <span className="text-sm">Budget-friendly meal options</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Active Notice */}
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                            <span className="bg-[#EE2722] text-white px-3 py-1 rounded-full text-xs font-bold uppercase">Active</span>
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                                <FaUtensils className="text-[#EE2722]" />
                                <span><strong>Desktop Drag Mode:</strong> Drag menu items from the left panel to your weekly calendar! Hover for preview.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Budget, Nutrition, Export Section */}
            <section className="py-8 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

                        {/* Weekly Budget */}
                        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                            <h3 className="text-xl font-bold mb-4 text-[#EE2722]">Weekly Budget</h3>
                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Set Your Budget</label>
                                <div className="flex items-center gap-2">
                                    <span className="text-2xl text-gray-700">$</span>
                                    <input
                                        type="number"
                                        value={budget}
                                        onChange={(e) => setBudget(Number(e.target.value))}
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EE2722]"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2 border-t pt-4">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Total Spent:</span>
                                    <span className="text-[#EE2722] font-bold text-xl">${totalSpent.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Remaining:</span>
                                    <span className="text-green-600 font-bold text-xl">${(budget - totalSpent).toFixed(2)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Nutrition */}
                        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                            <h3 className="text-xl font-bold mb-4 text-[#EE2722]">Nutrition</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Total Calories:</span>
                                    <span className="text-2xl font-bold text-gray-900">0</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Avg per Day:</span>
                                    <span className="text-2xl font-bold text-gray-900">0</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Total Meals:</span>
                                    <span className="text-2xl font-bold text-gray-900">0</span>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t">
                                <p className="text-xs text-gray-500">
                                    Tip: Aim for 2000-2500 calories per day for balanced nutrition
                                </p>
                            </div>
                        </div>

                        {/* Export Plan */}
                        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
                            <h3 className="text-xl font-bold mb-4 text-[#EE2722]">Export Plan</h3>
                            <div className="space-y-3">
                                <button className="w-full py-3 bg-[#EE2722] hover:bg-[#C4162E] text-white rounded-lg font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                                    <FaFileDownload />
                                    Download PDF
                                </button>
                                <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-all shadow-md hover:shadow-lg">
                                    Email Plan
                                </button>
                                <button className="w-full py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                                    <FaTrash />
                                    Clear All
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Meal Planning Interface */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">

                        {/* Left Sidebar - Menu Items */}
                        <div className="lg:col-span-1">
                            <div className="bg-white border-2 border-[#EE2722] rounded-xl p-4 sticky top-20">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-bold text-[#1A1A1A]">Chili's Menu</h3>
                                    <span className="bg-[#EE2722] text-white px-3 py-1 rounded-full text-xs font-bold">85 Items</span>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Drag & Drop to plan</p>

                                {/* Search */}
                                <input
                                    type="text"
                                    placeholder="Search menu items..."
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#EE2722]"
                                />

                                {/* Category Filter */}
                                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#EE2722]">
                                    <option>All Categories (85 items)</option>
                                    <option>3 For Me</option>
                                    <option>Appetizers</option>
                                    <option>Burgers</option>
                                </select>

                                {/* Menu Items List */}
                                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                                    {menuItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-gray-50 border-2 border-gray-200 rounded-lg p-3 hover:border-[#EE2722] hover:shadow-md transition-all cursor-grab"
                                        >
                                            <div className="flex items-start justify-between mb-1">
                                                <h4 className="font-bold text-sm text-[#1A1A1A]">{item.name}</h4>
                                                {item.popular && <FaStar className="text-yellow-500 text-xs" />}
                                            </div>
                                            <p className="text-xs text-gray-600 mb-2">{item.category}</p>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[#EE2722] font-bold text-sm">${item.price}</span>
                                                <span className="text-xs text-gray-500">{item.calories} cal</span>
                                            </div>
                                            <div className="flex gap-2 mt-2">
                                                <button className="flex-1 text-xs bg-white border border-gray-300 rounded py-1 hover:border-[#EE2722] transition-colors">Appetizers</button>
                                                <button className="flex-1 text-xs bg-white border border-gray-300 rounded py-1 hover:border-[#EE2722] transition-colors">Drag</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Quick Links */}
                                <div className="mt-4 pt-4 border-t border-gray-200">
                                    <h4 className="font-bold text-sm mb-2 text-[#1A1A1A]">Quick Links</h4>
                                    <div className="space-y-1">
                                        <Link href="#" className="text-xs text-[#EE2722] hover:underline block">View Complete Menus & $Prices</Link>
                                        <Link href="#" className="text-xs text-[#EE2722] hover:underline block">Download Official Chipotle Menu PDF</Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Weekly Calendar */}
                        <div className="lg:col-span-3">
                            <h2 className="text-2xl font-bold mb-6 text-[#EE2722]">Your Weekly Meal Plan</h2>

                            <div className="space-y-6">
                                {daysOfWeek.map((day) => (
                                    <div key={day} className="bg-white border border-gray-200 rounded-xl p-6">
                                        <h3 className="text-xl font-bold mb-4 text-[#EE2722]">{day}</h3>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {/* Lunch */}
                                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 min-h-[100px] hover:border-[#EE2722] transition-colors">
                                                <h4 className="font-semibold text-sm text-blue-600 mb-2">Lunch</h4>
                                                <p className="text-xs text-gray-400 text-center py-6">Drop lunch item here</p>
                                            </div>

                                            {/* Dinner */}
                                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 min-h-[100px] hover:border-[#EE2722] transition-colors">
                                                <h4 className="font-semibold text-sm text-blue-600 mb-2">Dinner</h4>
                                                <p className="text-xs text-gray-400 text-center py-6">Drop dinner item here</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="bg-gradient-to-br from-[#EE2722] to-[#A00016] py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Start Planning Your Perfect Week
                    </h2>
                    <p className="text-white text-lg mb-6 max-w-2xl mx-auto">
                        Organize your meals, track nutrition, and stay on budget with our free meal planner
                    </p>
                    <Link
                        href="/menu-prices"
                        className="inline-flex items-center justify-center px-10 py-4 bg-white hover:bg-gray-100 text-[#EE2722] rounded-full font-bold text-base uppercase tracking-wide border-4 border-[#1A2847] transition-all shadow-xl"
                    >
                        Browse Full Menu
                    </Link>
                </div>
            </section>
        </div>
    );
}
