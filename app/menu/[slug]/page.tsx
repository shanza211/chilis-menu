import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Menu items data (same as menu-prices page)
const menuItems = {
    '3-for-me': {
        name: '3 For Me',
        slug: '3-for-me',
        price: '10.99',
        calories: '800',
        image: '/3-For-Me/3-piece-Crisper-Combo.jpg',
        description: 'Choose any appetizer, entree, and drink for an incredible value. Perfect for anyone looking for a complete meal at a great price.',
        fullDescription: 'The ultimate value meal at Chili\'s! Customize your experience by selecting from our delicious appetizers, mouth-watering entrees, and refreshing drinks. This combo offers the flexibility to create your perfect meal while saving money.',
        ingredients: ['Choice of Appetizer: Wings, Mozzarella Sticks, or Southwest Egg Rolls', 'Choice of Entree: Burger, Chicken Crispers, or Sirloin', 'Choice of Drink: Soft drink, iced tea, or lemonade'],
        nutritionFacts: {
            calories: '800',
            protein: '45g',
            carbs: '85g',
            fat: '30g',
            sodium: '1850mg',
        },
        servingSize: '1 combo',
        prepTime: '15-20 minutes',
        category: '3 For Me'
    },
    'southwestern-egg-rolls': {
        name: 'Southwestern Egg Rolls',
        slug: 'southwestern-egg-rolls',
        price: '8.99',
        calories: '820',
        image: '/Appetizers/Southwestern-Eggrolls.jpg',
        description: 'Smoked chicken, black beans, corn, jalapeño Jack cheese, red peppers & spinach wrapped inside a crispy flour tortilla.',
        fullDescription: 'A Chili\'s signature appetizer! These crispy egg rolls are stuffed with a flavorful blend of smoked chicken, black beans, corn, jalapeño Jack cheese, red peppers, and spinach. Served with our house-made avocado-ranch dipping sauce.',
        ingredients: ['Smoked chicken', 'Black beans', 'Corn', 'Jalapeño Jack cheese', 'Red peppers', 'Spinach', 'Crispy flour tortilla', 'Avocado-ranch dipping sauce'],
        nutritionFacts: {
            calories: '820',
            protein: '32g',
            carbs: '68g',
            fat: '48g',
            sodium: '1680mg',
        },
        servingSize: '3 egg rolls',
        prepTime: '10-12 minutes',
        category: 'Appetizers'
    },
    'boneless-wings': {
        name: 'Boneless Wings',
        slug: 'boneless-wings',
        price: '11.99',
        calories: '830',
        image: '/Appetizers/Boneless-Wings.jpg',
        description: 'Crispy breaded chicken breast tossed in your choice of sauce.',
        fullDescription: 'Tender, all-white meat chicken breast, lightly breaded and fried to crispy perfection. Tossed in your choice of signature sauce: Buffalo, Honey-Chipotle, Nashville Hot, BBQ, or House BBQ. Served with celery and ranch or bleu cheese dressing.',
        ingredients: ['Chicken breast', 'Crispy breading', 'Choice of sauce: Buffalo, Honey-Chipotle, Nashville Hot, BBQ', 'Celery sticks', 'Ranch or bleu cheese dressing'],
        nutritionFacts: {
            calories: '830',
            protein: '52g',
            carbs: '48g',
            fat: '46g',
            sodium: '2100mg',
        },
        servingSize: '10 pieces',
        prepTime: '12-15 minutes',
        category: 'Appetizers'
    },
    'baby-back-ribs-full-rack': {
        name: 'Baby Back Ribs - Full Rack',
        slug: 'baby-back-ribs-full-rack',
        price: '24.99',
        calories: '890',
        image: '/Appetizers/BBQ-Classics/Baby-Back-Ribs-Full.jpg',
        description: 'Fall-off-the-bone slow-smoked pork ribs basted with our signature BBQ sauce.',
        fullDescription: 'Our award-winning baby back ribs are slow-smoked to perfection for hours, ensuring they\'re tender and fall off the bone. Basted with Chili\'s signature BBQ sauce and served with your choice of two sides and homestyle fries.',
        ingredients: ['Slow-smoked baby back ribs', 'Signature BBQ sauce', 'Choice of two sides', 'Homestyle fries'],
        nutritionFacts: {
            calories: '890',
            protein: '62g',
            carbs: '42g',
            fat: '52g',
            sodium: '1950mg',
        },
        servingSize: 'Full rack',
        prepTime: '20-25 minutes',
        category: 'BBQ Classics'
    },
    'baby-back-ribs-half-rack': {
        name: 'Baby Back Ribs - Half Rack',
        slug: 'baby-back-ribs-half-rack',
        price: '18.99',
        calories: '440',
        image: '/Appetizers/BBQ-Classics/Baby-Back-Ribs-Half.jpg',
        description: 'Half rack of our fall-off-the-bone slow-smoked pork ribs basted with BBQ sauce.',
        fullDescription: 'Perfect for a lighter appetite! Our slow-smoked baby back ribs are tender and delicious, basted with Chili\'s signature BBQ sauce. Comes with your choice of one side.',
        ingredients: ['Slow-smoked baby back ribs', 'Signature BBQ sauce', 'Choice of one side'],
        nutritionFacts: {
            calories: '440',
            protein: '31g',
            carbs: '21g',
            fat: '26g',
            sodium: '975mg',
        },
        servingSize: 'Half rack',
        prepTime: '15-20 minutes',
        category: 'BBQ Classics'
    },
    'big-smasher-burger': {
        name: 'Big Smasher Burger',
        slug: 'big-smasher-burger',
        price: '11.49',
        calories: '1180',
        image: '/Big-Mouth-Burgers/Big-Smasher-Burger.jpg',
        description: 'Double patty beef burger with melted cheese, pickles, and special sauce.',
        fullDescription: 'Two juicy smashed beef patties with American cheese, crispy pickles, diced onions, and our special Big Smasher sauce on a toasted bun. Served with homestyle fries.',
        ingredients: ['Two beef patties', 'American cheese', 'Pickles', 'Diced onions', 'Big Smasher sauce', 'Toasted bun', 'Homestyle fries'],
        nutritionFacts: {
            calories: '1180',
            protein: '58g',
            carbs: '78g',
            fat: '68g',
            sodium: '1820mg',
        },
        servingSize: '1 burger with fries',
        prepTime: '12-15 minutes',
        category: 'Big Mouth Burgers'
    },
    'margarita-grilled-chicken': {
        name: 'Margarita Grilled Chicken',
        slug: 'margarita-grilled-chicken',
        price: '14.49',
        calories: '730',
        image: '/Chicken-&-Seafood/Margarita-Grilled-Chicken.jpg',
        description: 'Grilled chicken breast marinated in a sweet and tangy margarita glaze.',
        fullDescription: 'Tender grilled chicken breast marinated in our signature tequila-lime margarita glaze. Topped with pico de gallo and served with Mexican rice and black beans.',
        ingredients: ['Grilled chicken breast', 'Tequila-lime margarita glaze', 'Pico de gallo', 'Mexican rice', 'Black beans'],
        nutritionFacts: {
            calories: '730',
            protein: '54g',
            carbs: '68g',
            fat: '24g',
            sodium: '1650mg',
        },
        servingSize: '1 entrée',
        prepTime: '15-18 minutes',
        category: 'Chicken & Seafood'
    },
    'cajun-chicken-pasta': {
        name: 'Cajun Chicken Pasta',
        slug: 'cajun-chicken-pasta',
        price: '14.99',
        calories: '1340',
        image: '/Chicken-&-Seafood/Cajun-Chicken-Pasta.jpg',
        description: 'Penne pasta with Cajun-spiced grilled chicken and sautéed peppers in Alfredo sauce.',
        fullDescription: 'A spicy and creamy favorite! Penne pasta tossed with Cajun-spiced grilled chicken, sautéed bell peppers and onions in a rich Alfredo sauce. Served with garlic toast.',
        ingredients: ['Penne pasta', 'Cajun-spiced grilled chicken', 'Bell peppers', 'Onions', 'Alfredo sauce', 'Garlic toast'],
        nutritionFacts: {
            calories: '1340',
            protein: '64g',
            carbs: '98g',
            fat: '76g',
            sodium: '2280mg',
        },
        servingSize: '1 entrée',
        prepTime: '15-18 minutes',
        category: 'Chicken & Seafood'
    },
};

type MenuItemPageProps = {
    params: {
        slug: string;
    };
};

export default function MenuItemPage({ params }: MenuItemPageProps) {
    const item = menuItems[params.slug as keyof typeof menuItems];

    if (!item) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[#EE2722] via-[#D0021B] to-[#A00016] py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
                            {item.category}
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                            {item.name}
                        </h1>
                        <p className="text-white text-lg md:text-xl max-w-2xl mx-auto">
                            {item.description}
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {/* Image */}
                        <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                            />
                        </div>

                        {/* Nutrition & Details */}
                        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                            <h2 className="text-2xl font-bold mb-6 text-[#1A1A1A]">Nutrition & Details</h2>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center border-b pb-3">
                                    <span className="text-gray-600 font-semibold">Price</span>
                                    <span className="text-[#EE2722] font-bold text-2xl">${item.price}</span>
                                </div>

                                <div className="flex justify-between items-center border-b pb-3">
                                    <span className="text-gray-600 font-semibold">Calories</span>
                                    <span className="font-bold text-lg">{item.nutritionFacts.calories}</span>
                                </div>

                                <div className="flex justify-between items-center border-b pb-3">
                                    <span className="text-gray-600 font-semibold">Protein</span>
                                    <span className="font-bold">{item.nutritionFacts.protein}</span>
                                </div>

                                <div className="flex justify-between items-center border-b pb-3">
                                    <span className="text-gray-600 font-semibold">Carbohydrates</span>
                                    <span className="font-bold">{item.nutritionFacts.carbs}</span>
                                </div>

                                <div className="flex justify-between items-center border-b pb-3">
                                    <span className="text-gray-600 font-semibold">Fat</span>
                                    <span className="font-bold">{item.nutritionFacts.fat}</span>
                                </div>

                                <div className="flex justify-between items-center border-b pb-3">
                                    <span className="text-gray-600 font-semibold">Sodium</span>
                                    <span className="font-bold">{item.nutritionFacts.sodium}</span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600 font-semibold">Serving Size</span>
                                    <span className="font-bold">{item.servingSize}</span>
                                </div>
                            </div>

                            <div className="mt-8">
                                <Link
                                    href="/menu-prices"
                                    className="w-full block text-center py-3 bg-[#EE2722] hover:bg-[#C4162E] text-white rounded-lg font-bold transition-all"
                                >
                                    View Full Menu
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Full Description */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6">About {item.name}</h2>
                        <p className="text-gray-700 text-lg leading-relaxed mb-8">
                            {item.fullDescription}
                        </p>
                    </div>
                </div>
            </section>

            {/* Ingredients */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold mb-6">Ingredients</h2>
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
                            <ul className="space-y-2">
                                {item.ingredients.map((ingredient, index) => (
                                    <li key={index} className="flex items-start">
                                        <span className="text-[#EE2722] mr-2">•</span>
                                        <span className="text-gray-700">{ingredient}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Expert Ordering Tips */}
            <section className="py-12 bg-gradient-to-br from-[#EE2722] to-[#C4162E]">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-white">
                        <h2 className="text-3xl font-bold mb-6">Expert Ordering Tips</h2>

                        <div className="space-y-4">
                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                                <h3 className="font-bold text-xl mb-2">Best Time</h3>
                                <p>Order during lunch hours (11am-2pm) for the freshest preparation and fastest service.</p>
                            </div>

                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                                <h3 className="font-bold text-xl mb-2">Make it Special</h3>
                                <p>Ask for extra sauce on the side or customize the spice level to your preference.</p>
                            </div>

                            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                                <h3 className="font-bold text-xl mb-2">Pair With</h3>
                                <p>This item pairs perfectly with our famous Presidente Margarita or a cold beer.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>

                        <div className="space-y-6">
                            <div className="border-b pb-6">
                                <h3 className="font-bold text-xl mb-2">Is {item.name} available all day?</h3>
                                <p className="text-gray-700">Yes! {item.name} is available during all operating hours at Chili's.</p>
                            </div>

                            <div className="border-b pb-6">
                                <h3 className="font-bold text-xl mb-2">Can I customize {item.name}?</h3>
                                <p className="text-gray-700">Absolutely! Our team is happy to accommodate dietary preferences and customizations. Just ask your server.</p>
                            </div>

                            <div className="border-b pb-6">
                                <h3 className="font-bold text-xl mb-2">Is {item.name} available for takeout?</h3>
                                <p className="text-gray-700">Yes, all menu items are available for takeout and delivery through our online ordering system.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Order {item.name}?</h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Experience the delicious flavors of Chili's. Find a location near you!
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link
                            href="/menu-prices"
                            className="px-8 py-4 bg-white border-2 border-[#EE2722] text-[#EE2722] rounded-full font-bold hover:bg-[#EE2722] hover:text-white transition-all"
                        >
                            View Full Menu
                        </Link>
                        <Link
                            href="https://www.chilis.com/locations"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 bg-[#EE2722] hover:bg-[#C4162E] text-white rounded-full font-bold transition-all border-4 border-[#1A2847]"
                        >
                            Find Nearest Location
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
