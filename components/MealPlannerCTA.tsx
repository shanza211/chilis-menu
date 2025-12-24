import Link from 'next/link';

export default function MealPlannerCTA() {
    return (
        <section className="py-16 bg-gradient-to-r from-[#D81F26] to-[#B91C22]">
            <div className="container-custom max-w-4xl text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Plan Your Perfect Chili's Meal
                </h2>
                <p className="text-base md:text-lg mb-8 opacity-95 max-w-2xl mx-auto">
                    Use our interactive meal planner to customize your order, calculate calories, and see the total price before you go.
                </p>
                <Link
                    href="/meal-planner"
                    className="inline-block bg-white text-gray-900 px-8 py-3 rounded-md font-bold text-base hover:bg-gray-100 transition-colors shadow-lg"
                >
                    Try Meal Planner
                </Link>
            </div>
        </section>
    );
}
