/**
 * Complete Chili's Menu Categories and Items Data
 */

export interface ChilisCategory {
    id: string;
    name: string;
    slug: string;
    description?: string;
}

export interface ChilisMenuItem {
    id: string;
    name: string;
    slug: string;
    category: string;
    description: string;
    price: string;
    calories: number;
    image?: string;
}

export const chilisCategories: ChilisCategory[] = [
    { id: '1', name: 'Featured Items', slug: 'featured-items', description: 'Our most popular menu items' },
    { id: '2', name: 'Appetizers', slug: 'appetizers', description: 'Shareable starters' },
    { id: '3', name: 'Salads', slug: 'salads', description: 'Fresh and crispy salads' },
    { id: '4', name: 'Soups & Chili', slug: 'soups-chili', description: 'Warm and hearty soups' },
    { id: '5', name: 'Fajitas', slug: 'fajitas', description: 'Sizzling fajitas' },
    { id: '6', name: 'Entrées', slug: 'entrees', description: 'Classic main dishes' },
    { id: '7', name: 'Steaks', slug: 'steaks', description: 'Hand-cut steaks' },
    { id: '8', name: 'Chicken & Seafood', slug: 'chicken-seafood', description: 'Grilled and crispy favorites' },
    { id: '9', name: 'Quesadillas', slug: 'quesadillas', description: 'Cheesy quesadillas' },
    { id: '10', name: 'Bowls & Quesadillas', slug: 'bowls-quesadillas', description: 'Fresh bowls' },
    { id: '11', name: 'Sandwiches', slug: 'sandwiches', description: 'Burgers and sandwiches' },
    { id: '12', name: 'Lunch Favorites', slug: 'lunch-favorites', description: 'Perfect lunch portions' },
    { id: '13', name: 'Salads & Soups', slug: 'salads-soups', description: 'Lighter options' },
    { id: '14', name: 'To Go Alcohol', slug: 'to-go-alcohol', description: 'Margaritas to go' },
    { id: '15', name: 'Desserts', slug: 'desserts', description: 'Sweet treats' },
    { id: '16', name: 'Sides & Sauces', slug: 'sides-sauces', description: 'Perfect sides' },
    { id: '17', name: 'Kids Menu', slug: 'kids-menu', description: 'Kids favorites' },
    { id: '18', name: 'Beverages', slug: 'beverages', description: 'Drinks and cocktails' }
];

export const chilisMenuItems: ChilisMenuItem[] = [
    // FEATURED ITEMS
    { id: 'f1', name: 'Big Mouth Bites', slug: 'big-mouth-bites', category: 'featured-items', description: 'Mini burgers with all the fixings', price: '15.99', calories: 1270, image: '/Featured-Items/The-Big-QP-Burger.jpg' },
    { id: 'f2', name: 'Triple Dipper', slug: 'triple-dipper-featured', category: 'featured-items', description: 'Choose any 3 appetizers - Wings, Egg Rolls, Chicken Crispers', price: '15.99', calories: 1740, image: '/Featured-Items/Triple-Dipper.jpg' },
    { id: 'f3', name: 'Chicken Crispers Combo', slug: 'chicken-crispers-combo', category: 'featured-items', description: 'Hand-battered chicken tenders with honey mustard', price: '16.59', calories: 1600, image: '/Featured-Items/Crispy-Chicken-Crispers-Combo.jpg' },
    { id: 'f4', name: 'Bacon Rancher Burger', slug: 'bacon-rancher-burger', category: 'featured-items', description: 'Bacon, ranch, cheese and all the fixings', price: '16.69', calories: 1690, image: '/Featured-Items/Full-Rack-of-Ribs.jpg' },
    { id: 'f5', name: 'Oldtimer with Cheese', slug: 'oldtimer-with-cheese', category: 'featured-items', description: 'Classic burger with cheese', price: '10.99', calories: 840, image: '/Big-Mouth-Burgers/Oldtimer-Burger.jpg' },
    { id: 'f6', name: 'Cajun Shrimp Pasta', slug: 'cajun-shrimp-pasta-featured', category: 'featured-items', description: 'Spicy shrimp with penne pasta', price: '15.99', calories: 1070, image: '/Chicken-&-Seafood/Cajun-Chicken-Pasta.jpg' },

    // APPETIZERS
    { id: 'a1', name: 'Triple Dipper', slug: 'triple-dipper', category: 'appetizers', description: 'Choose any 3: Wings, Egg Rolls, Chicken Crispers', price: '15.99', calories: 1740, image: '/Appetizers/Dip-Trio.jpg' },
    { id: 'a2', name: 'Southwestern Eggrolls', slug: 'southwestern-eggrolls', category: 'appetizers', description: 'Smoked chicken, black beans, corn, jalapeño Jack cheese', price: '12.29', calories: 800, image: '/Appetizers/Southwestern-Eggrolls.jpg' },
    { id: 'a3', name: 'Boneless Wings', slug: 'boneless-wings', category: 'appetizers', description: 'Crispy chicken wings tossed in your choice of sauce', price: '11.99', calories: 830, image: '/Appetizers/Boneless-Wings.jpg' },
    { id: 'a4', name: 'Bone-In Wings', slug: 'bone-in-wings', category: 'appetizers', description: 'Classic bone-in chicken wings with signature sauces', price: '12.99', calories: 780, image: '/Appetizers/Bone-In-Wings.jpg' },
    { id: 'a5', name: 'Texas Cheese Fries', slug: 'texas-cheese-fries', category: 'appetizers', description: 'Loaded with cheddar cheese and jalapeños', price: '12.99', calories: 1800, image: '/Appetizers/Texas-Cheese-Fries.jpg' },
    { id: 'a6', name: 'Skillet Queso', slug: 'skillet-queso', category: 'appetizers', description: 'Spicy cheese dip with beef and pico de gallo', price: '10.29', calories: 1340, image: '/Appetizers/Skillet-Beef-Queso.jpg' },
    { id: 'a7', name: 'White Skillet Queso', slug: 'white-skillet-queso', category: 'appetizers', description: 'Creamy white cheese dip with spinach', price: '7.49', calories: 710, image: '/Appetizers/White-Skillet-Queso.jpg' },
    { id: 'a8', name: 'Chips & Salsa', slug: 'chips-salsa', category: 'appetizers', description: 'Freshly made tortilla chips with house salsa', price: '7.29', calories: 910, image: '/Appetizers/Chips-&-Salsa.jpg' },
    { id: 'a9', name: 'Fresh Guacamole', slug: 'fresh-guacamole', category: 'appetizers', description: 'Made fresh daily with ripe avocados', price: '6.99', calories: 280, image: '/Appetizers/Fresh-Guacamole.jpg' },
    { id: 'a10', name: 'Fried Mozzarella', slug: 'fried-mozzarella', category: 'appetizers', description: 'Crispy fried mozzarella sticks with marinara', price: '7.99', calories: 640, image: '/Appetizers/Fried-Mozzarella.jpg' },
    { id: 'a11', name: 'Honey Chipotle Mozzarella', slug: 'honey-chipotle-mozzarella', category: 'appetizers', description: 'Mozzarella sticks with honey chipotle dipping sauce', price: '8.49', calories: 680, image: '/Appetizers/Honey-Chipotle-Mozzarella.jpg' },
    { id: 'a12', name: 'Nashville Hot Mozzarella', slug: 'nashville-hot-mozzarella', category: 'appetizers', description: 'Spicy Nashville-style mozzarella sticks', price: '8.49', calories: 720, image: '/Appetizers/Nashville=Hot-Mozzarella.jpg' },

    // SALADS
    { id: 's1', name: 'Quesadilla Explosion Salad', slug: 'quesadilla-explosion-salad', category: 'salads', description: 'Chicken quesadilla over mixed greens', price: '16.69', calories: 1180, image: '/Salads-&-Soups/Quesadilla-Explosion-Crispers-Salad.jpg' },
    { id: 's2', name: 'Santa Fe Chicken Salad', slug: 'santa-fe-chicken-salad', category: 'salads', description: 'Grilled chicken, corn, black beans, tortilla strips', price: '16.69', calories: 540, image: '/Salads-&-Soups/Santa-Fe-Salad.jpg' },
    { id: 's3', name: 'Santa Fe Crispers Salad', slug: 'santa-fe-crispers-salad', category: 'salads', description: 'Crispy chicken tenders over Santa Fe salad', price: '16.69', calories: 920, image: '/Salads-&-Soups/Santa-Fe-Crispers-Salad.jpg' },
    { id: 's4', name: 'House Salad', slug: 'house-salad', category: 'salads', description: 'Fresh mixed greens with your choice of dressing', price: '6.89', calories: 270, image: '/Salads-&-Soups/Side-House-Salad.jpg' },

    // SOUPS & CHILI
    { id: 'sc1', name: 'Original Chili Cup', slug: 'original-chili', category: 'soups-chili', description: 'Award-winning chili with beans', price: '6.29', calories: 210, image: '/Salads-&-Soups/Bowl-of-Soup.jpg' },
    { id: 'sc2', name: 'Soup Bowl', slug: 'soup-bowl', category: 'soups-chili', description: 'Large bowl of soup of the day', price: '8.29', calories: 390, image: '/Salads-&-Soups/Bowl-of-Soup.jpg' },
    { id: 'sc3', name: 'Soup Cup', slug: 'soup-cup', category: 'soups-chili', description: 'Cup of soup of the day', price: '6.29', calories: 210, image: '/Salads-&-Soups/Cup-of-Soup.jpg' },

    // FAJITAS
    { id: 'fj1', name: 'The Classics', slug: 'the-classics-fajitas', category: 'fajitas', description: 'Choose chicken, steak, or carnitas fajitas', price: '15.49', calories: 840, image: '/Fajitas/The-Classics.jpg' },
    { id: 'fj2', name: 'Pick Any 2 Fajitas', slug: 'pick-any-2-fajitas', category: 'fajitas', description: 'Mix and match: Chicken, Steak, Shrimp, or Carnitas', price: '17.99', calories: 920, image: '/Fajitas/Pick-Any-2.jpg' },
    { id: 'fj3', name: 'Fajitas for 2', slug: 'fajitas-for-2', category: 'fajitas', description: 'Double portion perfect for sharing', price: '32.99', calories: 1680, image: '/Fajitas/Fajitas-for-2.jpg' },
    { id: 'fj4', name: 'The Original Trio Fajitas', slug: 'original-trio-fajitas', category: 'fajitas', description: 'Chicken, steak, and shrimp combo', price: '19.99', calories: 1050, image: '/Fajitas/The-Original-Trio.jpg' },

    // ENTRÉES
    { id: 'e1', name: 'Cajun Shrimp Pasta', slug: 'cajun-shrimp-pasta', category: 'entrees', description: 'Spicy shrimp with penne pasta in Alfredo sauce', price: '15.99', calories: 1070 },
    { id: 'e2', name: 'Ancho Salmon', slug: 'ancho-salmon', category: 'entrees', description: 'Grilled salmon with ancho chile glaze', price: '22.99', calories: 620 },
    { id: 'e3', name: 'Country Fried Steak', slug: 'country-fried-steak', category: 'entrees', description: 'Hand-battered steak with cream gravy', price: '14.99', calories: 1180 },
    { id: 'e4', name: 'Texas-Size Baby Back Ribs', slug: 'texas-size-baby-back-ribs', category: 'entrees', description: 'Full rack of slow-smoked ribs', price: '21.69', calories: 2200 },
    { id: 'e5', name: 'Smothered Chicken', slug: 'smothered-chicken', category: 'entrees', description: 'Grilled chicken topped with cheese and bacon', price: '14.99', calories: 980 },
    { id: 'e6', name: 'Monterey Chicken', slug: 'monterey-chicken', category: 'entrees', description: 'Grilled chicken with BBQ sauce and cheese', price: '14.99', calories: 920 },

    // STEAKS
    { id: 'st1', name: 'Classic Sirloin - 10oz', slug: 'classic-sirloin-10oz', category: 'steaks', description: '10 oz choice sirloin with seasoning', price: '15.99', calories: 390, image: '/Steaks/Classic-Sirloin-10oz.jpg' },
    { id: 'st2', name: 'Classic Sirloin - 6oz', slug: 'classic-sirloin-6oz', category: 'steaks', description: '6 oz choice sirloin with seasoning', price: '13.99', calories: 390, image: '/Steaks/Classic-Sirloin-6oz.jpg' },
    { id: 'st3', name: 'Classic Ribeye', slug: 'classic-ribeye', category: 'steaks', description: '12 oz center-cut ribeye', price: '24.79', calories: 620, image: '/Steaks/Classic-Ribeye.jpg' },
    { id: 'st4', name: 'Guiltless Sirloin - 10oz', slug: 'guiltless-sirloin-10oz', category: 'steaks', description: '10 oz sirloin with steamed broccoli', price: '17.99', calories: 590, image: '/Steaks/Guiltless-Sirloin-10oz..jpg' },
    { id: 'st5', name: 'Guiltless Sirloin - 6oz', slug: 'guiltless-sirloin-6oz', category: 'steaks', description: '6 oz sirloin with steamed vegetables', price: '14.99', calories: 420, image: '/Steaks/Guiltless-Sirloin-6-oz..jpg' },
    { id: 'st6', name: 'Surf & Turf Ribeye', slug: 'surf-turf-ribeye', category: 'steaks', description: 'Ribeye topped with garlic shrimp', price: '26.99', calories: 690, image: '/Steaks/Surf-&-Turf-Ribeye.jpg' },
    { id: 'st7', name: 'Surf & Turf Sirloin - 10oz', slug: 'surf-turf-sirloin-10oz', category: 'steaks', description: '10 oz sirloin topped with garlic shrimp', price: '21.99', calories: 920, image: '/Steaks/Surf-&-Turf-Sirloin – 10oz.jpg' },

    // CHICKEN & SEAFOOD
    { id: 'cs1', name: 'Margarita Grilled Chicken', slug: 'margarita-grilled-chicken', category: 'chicken-seafood', description: 'Marinated chicken breast with garlic lime sauce', price: '16.99', calories: 660, image: '/Chicken-&-Seafood/Margarita-Grilled-Chicken.jpg' },
    { id: 'cs2', name: 'Ancho Salmon', slug: 'ancho-salmon-seafood', category: 'chicken-seafood', description: 'Grilled salmon with ancho chile glaze', price: '22.99', calories: 620, image: '/Chicken-&-Seafood/Ancho-Salmon.jpg' },
    { id: 'cs3', name: 'Cajun Pasta with Chicken', slug: 'cajun-pasta', category: 'chicken-seafood', description: 'Spicy Cajun chicken with penne pasta', price: '16.49', calories: 1070, image: '/Chicken-&-Seafood/Cajun-Pasta.jpg' },
    { id: 'cs4', name: 'Ultimate Cajun Pasta', slug: 'ultimate-cajun-pasta', category: 'chicken-seafood', description: 'Loaded Cajun pasta with chicken and shrimp', price: '17.99', calories: 1450, image: '/Chicken-&-Seafood/Ultimate-Cajun-Pasta.jpg' },
    { id: 'cs5', name: 'Chipotle Fresh Mex Bowl', slug: 'chipotle-fresh-mex-bowl', category: 'chicken-seafood', description: 'Grilled chicken with rice, beans, and veggies', price: '15.79', calories: 880, image: '/Chicken-&-Seafood/Chipotle-Fresh-Mex-Bowl.jpg' },

    // QUESADILLAS
    { id: 'q1', name: 'Chicken Bacon Ranch Quesadilla', slug: 'chicken-bacon-ranch-quesadilla', category: 'quesadillas', description: 'Grilled chicken, bacon, ranch, cheese', price: '16.59', calories: 1700, image: '/Bowls-&-Quesadillas/Chicken-Bacon-Ranch-Quesadillas.jpg' },
    { id: 'q2', name: 'Brisket Quesadilla', slug: 'brisket-quesadilla', category: 'quesadillas', description: 'Slow-smoked brisket with cheese', price: '16.49', calories: 1640, image: '/Bowls-&-Quesadillas/Brisket-Quesadillas.jpg' },
    { id: 'q3', name: 'Cheese Quesadilla', slug: 'cheese-quesadilla', category: 'quesadillas', description: 'Three cheese blend quesadilla', price: '9.99', calories: 980 },

    // BOWLS & QUESADILLAS
    { id: 'bq1', name: 'Chipotle Chicken Fresh Mex Bowl', slug: 'chipotle-chicken-fresh-mex-bowl', category: 'bowls-quesadillas', description: 'Rice, beans, chicken, corn, avocado', price: '12.99', calories: 890, image: '/Bowls-&-Quesadillas/Chipotle-Fresh-Mex-Bowl.jpg' },
    { id: 'bq2', name: 'Santa Fe Chicken Bowl', slug: 'santa-fe-chicken-bowl', category: 'bowls-quesadillas', description: 'Chicken, rice, black beans, corn, pico de gallo', price: '12.99', calories: 840 },

    // SANDWICHES
    { id: 'sw1', name: 'Crispy Chicken Sandwich', slug: 'crispy-chicken-sandwich', category: 'sandwiches', description: 'Hand-battered crispy chicken with lettuce and tomato', price: '14.89', calories: 860, image: '/Sandwiches/Crispy-Chicken-Sandwich.jpg' },
    { id: 'sw2', name: 'Deluxe Crispy Chicken Sandwich', slug: 'deluxe-crispy-chicken-sandwich', category: 'sandwiches', description: 'Crispy chicken with bacon, cheese, and ranch', price: '15.99', calories: 1120, image: '/Sandwiches/Deluxe-Crispy-Chicken-Sandwich.jpg' },
    { id: 'sw3', name: 'Bacon Guac Grilled Chicken', slug: 'bacon-guac-grilled-chicken', category: 'sandwiches', description: 'Grilled chicken with bacon and guacamole', price: '15.99', calories: 830, image: '/Sandwiches/Deluxe-Grilled-Chicken-Sandwich.jpg' },
    { id: 'sw4', name: 'Buffalo Chicken Ranch Sandwich', slug: 'buffalo-chicken-ranch-sandwich', category: 'sandwiches', description: 'Spicy buffalo chicken with cool ranch', price: '12.49', calories: 920, image: '/Sandwiches/Buffalo-Chicken-Ranch-Sandwich.jpg' },

    // LUNCH FAVORITES
    { id: 'l1', name: 'Crispy Chicken Crispers Combo', slug: 'lunch-crispy-chicken-crispers', category: 'lunch-favorites', description: 'Hand-battered chicken tenders lunch portion', price: '10.99', calories: 640, image: '/Lunch-Favorites/Crispy-Chicken-Crispers-Combo.jpg' },
    { id: 'l2', name: 'Honey Chipotle Chicken Crispers', slug: 'lunch-honey-chipotle-crispers', category: 'lunch-favorites', description: 'Crispy chicken with honey chipotle sauce', price: '11.49', calories: 720, image: '/Lunch-Favorites/Honey-Chipotle-Chicken-Crispers.jpg' },
    { id: 'l3', name: 'Nashville Hot Chicken Crispers', slug: 'lunch-nashville-hot-crispers', category: 'lunch-favorites', description: 'Spicy Nashville-style chicken tenders', price: '11.49', calories: 740, image: '/Lunch-Favorites/Nashville-Hot-Chicken-Crispers.jpg' },
    { id: 'l4', name: 'Boneless Wings', slug: 'lunch-boneless-wings', category: 'lunch-favorites', description: 'Crispy boneless wings lunch portion', price: '10.99', calories: 580, image: '/Lunch-Favorites/Boneless-Wings.jpg' },
    { id: 'l5', name: 'Big Smasher Burger', slug: 'lunch-big-smasher-burger', category: 'lunch-favorites', description: 'Smashed burger patty with cheese', price: '10.49', calories: 820, image: '/Lunch-Favorites/Big-Smasher-Burger.jpg' },
    { id: 'l6', name: 'The Big QP', slug: 'lunch-big-qp', category: 'lunch-favorites', description: 'Quarter pounder burger lunch size', price: '10.99', calories: 780, image: '/Lunch-Favorites/The-Big-QP.jpg' },
    { id: 'l7', name: 'Chicken Bacon Ranch Quesadilla', slug: 'lunch-chicken-bacon-ranch-quesadilla', category: 'lunch-favorites', description: 'Lunch portion quesadilla with chicken and bacon', price: '11.99', calories: 890, image: '/Lunch-Favorites/Chicken-Bacon-Ranch-Quesadillas.jpg' },
    { id: 'l8', name: 'Chipotle Fresh Mex Bowl', slug: 'lunch-chipotle-fresh-mex-bowl', category: 'lunch-favorites', description: 'Rice bowl with grilled chicken', price: '10.99', calories: 660, image: '/Lunch-Favorites/Chipotle-Fresh-Mex-Bowl.jpg' },
    { id: 'l9', name: 'Santa Fe Salad', slug: 'lunch-santa-fe-salad', category: 'lunch-favorites', description: 'Fresh salad with grilled chicken lunch size', price: '10.49', calories: 520, image: '/Lunch-Favorites/Santa-Fe-Salad.jpg' },
    { id: 'l10', name: 'Soup & House Salad', slug: 'lunch-soup-house-salad', category: 'lunch-favorites', description: 'Cup of soup with fresh house salad', price: '8.99', calories: 420, image: '/Lunch-Favorites/Soup-&-House-Salad.jpg' },

    // SALADS & SOUPS
    { id: 'ss1', name: 'Quesadilla Explosion Salad', slug: 'quesadilla-explosion-salad-combo', category: 'salads-soups', description: 'Chicken quesadilla over mixed greens', price: '12.99', calories: 1140, image: '/Salads-&-Soups/Quesadilla-Explosion-Salad.jpg' },
    { id: 'ss2', name: 'Quesadilla Explosion Crispers Salad', slug: 'quesadilla-explosion-crispers-salad', category: 'salads-soups', description: 'Crispy chicken with quesadilla over salad', price: '13.49', calories: 1220, image: '/Salads-&-Soups/Quesadilla-Explosion-Crispers-Salad.jpg' },
    { id: 'ss3', name: 'Santa Fe Salad', slug: 'santa-fe-salad-combo', category: 'salads-soups', description: 'Grilled chicken with corn and beans', price: '11.99', calories: 680, image: '/Salads-&-Soups/Santa-Fe-Salad.jpg' },
    { id: 'ss4', name: 'Santa Fe Crispers Salad', slug: 'santa-fe-crispers-salad-combo', category: 'salads-soups', description: 'Crispy chicken tenders over Santa Fe salad', price: '12.99', calories: 920, image: '/Salads-&-Soups/Santa-Fe-Crispers-Salad.jpg' },
    { id: 'ss5', name: 'Side House Salad', slug: 'side-house-salad', category: 'salads-soups', description: 'Fresh mixed greens', price: '5.99', calories: 240, image: '/Salads-&-Soups/Side-House-Salad.jpg' },
    { id: 'ss6', name: 'Bowl of Soup', slug: 'bowl-of-soup', category: 'salads-soups', description: 'Large bowl of soup of the day', price: '5.99', calories: 340, image: '/Salads-&-Soups/Bowl-of-Soup.jpg' },
    { id: 'ss7', name: 'Cup of Soup', slug: 'cup-of-soup', category: 'salads-soups', description: 'Cup of soup of the day', price: '3.99', calories: 180, image: '/Salads-&-Soups/Cup-of-Soup.jpg' },
    { id: 'ss8', name: 'Soup & House Salad', slug: 'soup-house-salad-combo', category: 'salads-soups', description: 'Cup of soup with house salad', price: '8.99', calories: 420, image: '/Salads-&-Soups/Soup-&-House-Salad.jpg' },

    // TO GO ALCOHOL
    { id: 'ta1', name: "Chili's House Mar-Go-Rita", slug: 'chilis-house-mar-go-rita', category: 'to-go-alcohol', description: 'Classic house margarita to go', price: '12.99', calories: 220, image: "/To-Go-Alcohol/Chili's-House-Mar-Go-Rita.jpg" },
    { id: 'ta2', name: "Chili's Gallon Mar-Go-Rita", slug: 'chilis-gallon-mar-go-rita', category: 'to-go-alcohol', description: 'Full gallon of house margaritas', price: '49.99', calories: 880, image: "/To-Go-Alcohol/Chili's-Gallon-Mar-Go-Rita.jpg" },
    { id: 'ta3', name: 'Presidente Margarita', slug: 'presidente-margarita', category: 'to-go-alcohol', description: 'Premium top-shelf margarita', price: '16.99', calories: 240, image: '/To-Go-Alcohol/Presidente-Margarita.jpg' },
    { id: 'ta4', name: 'Patron Margarita', slug: 'patron-margarita', category: 'to-go-alcohol', description: 'Patron Silver margarita', price: '15.99', calories: 230, image: '/To-Go-Alcohol/Patron-Margarita.jpg' },
    { id: 'ta5', name: 'Don Julio Margarita', slug: 'don-julio-margarita', category: 'to-go-alcohol', description: 'Don Julio Blanco margarita', price: '16.49', calories: 235, image: '/To-Go-Alcohol/Don-Julio-Margarita.jpg' },
    { id: 'ta6', name: 'Casamigos Margarita', slug: 'casamigos-margarita', category: 'to-go-alcohol', description: 'Casamigos Blanco margarita', price: '17.99', calories: 245, image: '/To-Go-Alcohol/Casamigos-Margarita.jpg' },
    { id: 'ta7', name: 'Henny Margarita', slug: 'henny-margarita', category: 'to-go-alcohol', description: 'Hennessy margarita twist', price: '18.99', calories: 280, image: '/To-Go-Alcohol/Henny-Margarita.jpg' },
    { id: 'ta8', name: 'El Niño Margarita', slug: 'el-nino-margarita', category: 'to-go-alcohol', description: 'Spicy jalapeño margarita', price: '13.99', calories: 225, image: '/To-Go-Alcohol/El-Niño-Margarita.jpg' },
    { id: 'ta9', name: 'Skinny Margarita', slug: 'skinny-margarita', category: 'to-go-alcohol', description: 'Low-calorie margarita option', price: '12.99', calories: 150, image: '/To-Go-Alcohol/Skinny-Margarita.jpg' },
    { id: 'ta10', name: 'Spice-A-Rita', slug: 'spice-a-rita', category: 'to-go-alcohol', description: 'Spicy margarita with heat', price: '13.49', calories: 220, image: '/To-Go-Alcohol/Spice-A-Rita.jpg' },
    { id: 'ta11', name: 'Good Witch Margarita', slug: 'good-witch-marg', category: 'to-go-alcohol', description: 'Magical seasonal margarita', price: '14.99', calories: 260, image: '/To-Go-Alcohol/Good-Witch-Marg.jpg' },
    { id: 'ta12', name: 'Witches Brew Margarita', slug: 'witches-brew-marg', category: 'to-go-alcohol', description: 'Bewitching seasonal margarita', price: '14.99', calories: 265, image: '/To-Go-Alcohol/Witches-Brew-Marg.jpg' },
    { id: 'ta13', name: "Tito's Punch", slug: 'titos-punch', category: 'to-go-alcohol', description: "Tito's vodka fruit punch", price: '13.99', calories: 240, image: "/To-Go-Alcohol/Tito's-Punch.jpg" },
    { id: 'ta14', name: "Tito's Watermelon Spritz", slug: 'titos-watermelon-spritz', category: 'to-go-alcohol', description: "Refreshing Tito's watermelon cocktail", price: '13.99', calories: 230, image: "/To-Go-Alcohol/Tito's-Watermelon-Spritz.jpg" },
    { id: 'ta15', name: 'Deep Eddy Strawberry Texas Lemonade', slug: 'deep-eddy-strawberry-lemonade', category: 'to-go-alcohol', description: 'Strawberry vodka lemonade', price: '13.49', calories: 250, image: '/To-Go-Alcohol/Deep-Eddy-Strawberry-Texas-Lemonade.jpg' },
    { id: 'ta16', name: 'Premium Long Island Iced Tea', slug: 'premium-long-island-iced-tea', category: 'to-go-alcohol', description: 'Classic Long Island mix to go', price: '15.99', calories: 340, image: '/To-Go-Alcohol/Premium-Long-Island-Iced-Tea.jpg' },

    // DESSERTS
    { id: 'd1', name: 'Molten Chocolate Cake', slug: 'molten-chocolate-cake', category: 'desserts', description: 'Warm chocolate cake with vanilla ice cream', price: '11.39', calories: 1170, image: '/Desserts/Molten-Chocolate-Cake..jpg' },
    { id: 'd2', name: 'Skillet Chocolate Chip Cookie', slug: 'skillet-chocolate-chip-cookie', category: 'desserts', description: 'Warm cookie skillet with vanilla ice cream', price: '9.99', calories: 1210, image: '/Desserts/Skillet-Chocolate-Chip-Cookie.jpg' },
    { id: 'd3', name: "Peanut Butter Pie made with REESE'S", slug: 'peanut-butter-pie-reeses', category: 'desserts', description: "Creamy peanut butter pie with REESE'S", price: '11.39', calories: 920, image: "/Desserts/Peanut-Butter-Pie-made-with-REESE'S.jpg" },

    // SIDES & SAUCES
    { id: 'si1', name: 'Classic Sides', slug: 'classic-sides', category: 'sides-sauces', description: 'Fries, mashed potatoes, rice, beans, and more', price: '3.79', calories: 280, image: '/Sides-&-Sauces/Sides.jpg' },
    { id: 'si2', name: 'Fries', slug: 'fries', category: 'sides-sauces', description: 'Crispy seasoned french fries', price: '3.79', calories: 420, image: '/Sides-&-Sauces/Sides.jpg' },
    { id: 'si3', name: 'Mashed Potatoes', slug: 'mashed-potatoes', category: 'sides-sauces', description: 'Creamy mashed potatoes', price: '3.79', calories: 280, image: '/Sides-&-Sauces/Sides.jpg' },
    { id: 'si4', name: 'Mexican Rice', slug: 'mexican-rice', category: 'sides-sauces', description: 'Seasoned Mexican-style rice', price: '3.79', calories: 240, image: '/Sides-&-Sauces/Sides.jpg' },
    { id: 'si5', name: 'Black Beans', slug: 'black-beans', category: 'sides-sauces', description: 'Seasoned black beans', price: '3.79', calories: 180, image: '/Sides-&-Sauces/Sides.jpg' },
    { id: 'si6', name: 'Steamed Broccoli', slug: 'steamed-broccoli', category: 'sides-sauces', description: 'Fresh steamed broccoli', price: '3.79', calories: 60, image: '/Sides-&-Sauces/Sides.jpg' },
    { id: 'si7', name: 'Street Corn', slug: 'street-corn', category: 'sides-sauces', description: 'Mexican-style corn with cotija cheese', price: '4.99', calories: 310, image: '/Sides-&-Sauces/Sides.jpg' },
    { id: 'si8', name: 'Sauce Options 4oz', slug: 'sauce-options-4oz', category: 'sides-sauces', description: 'Ranch, BBQ, Honey Chipotle, Buffalo, and more', price: '0.99', calories: 120, image: '/Sides-&-Sauces/sauce-options-4oz.jpg' },

    // KIDS MENU
    { id: 'k1', name: 'Pepper Pals Burger Bites', slug: 'pepper-pals-burger-bites', category: 'kids-menu', description: 'Mini burgers with fries', price: '6.99', calories: 540, image: '/Kids-Menu/Pepper-Pals-Burger-Bites.jpg' },
    { id: 'k2', name: 'Pepper Pals Cheeseburger Bites', slug: 'pepper-pals-cheeseburger-bites', category: 'kids-menu', description: 'Mini cheeseburgers with fries', price: '6.99', calories: 450, image: '/Kids-Menu/Pepper-Pals-Cheeseburger-Bites.jpg' },
    { id: 'k3', name: 'Pepper Pals Crispy Crispers', slug: 'pepper-pals-crispy-crispers', category: 'kids-menu', description: 'Crispy chicken tenders with side', price: '6.99', calories: 560, image: '/Kids-Menu/Pepper-Pals-Crispy-Crispers.jpg' },
    { id: 'k4', name: 'Pepper Pals Cheesy Chicken Pasta', slug: 'pepper-pals-cheesy-chicken-pasta', category: 'kids-menu', description: 'Creamy chicken pasta', price: '6.99', calories: 480, image: '/Kids-Menu/Pepper-Pals-Cheesy-Chicken-Pasta.jpg' },
    { id: 'k5', name: 'Pepper Pals Cheese Pizza', slug: 'pepper-pals-cheese-pizza', category: 'kids-menu', description: 'Personal cheese pizza', price: '6.99', calories: 500, image: '/Kids-Menu/Pepper-Pals-Cheese-Pizza.jpg' },
    { id: 'k6', name: 'Kraft Macaroni & Cheese', slug: 'kraft-macaroni-cheese', category: 'kids-menu', description: 'Classic Kraft Mac & Cheese', price: '6.99', calories: 310, image: '/Kids-Menu/Kraft-Macaroni-&-Cheese.jpg' },

    // BEVERAGES
    { id: 'b1', name: 'Classic Beverages', slug: 'classic-beverages', category: 'beverages', description: 'Soft drinks, iced tea, lemonade with free refills', price: '3.49', calories: 150, image: '/Beverages/beverages.jpg' },
    { id: 'b2', name: 'Soft Drinks', slug: 'soft-drinks', category: 'beverages', description: 'Coca-Cola products with free refills', price: '3.49', calories: 150, image: '/Beverages/beverages.jpg' },
    { id: 'b3', name: 'Iced Tea', slug: 'iced-tea', category: 'beverages', description: 'Freshly brewed sweetened or unsweetened', price: '3.49', calories: 5, image: '/Beverages/beverages.jpg' },
    { id: 'b4', name: 'Strawberry Lemonade', slug: 'strawberry-lemonade', category: 'beverages', description: 'Lemonade with fresh strawberries', price: '4.49', calories: 220, image: '/Beverages/Strawberry-Lemonade.jpg' },
    { id: 'b5', name: 'Gallon of Strawberry Lemonade', slug: 'gallon-strawberry-lemonade', category: 'beverages', description: 'Take home a full gallon', price: '12.99', calories: 880, image: '/Beverages/Gallon-of-Strawberry-Lemonade.jpg' },
    { id: 'b6', name: 'Dragonfruit Lemonade', slug: 'dragonfruit-lemonade', category: 'beverages', description: 'Exotic dragonfruit lemonade', price: '4.49', calories: 210, image: '/Beverages/Dragonfruit-Lemonade.jpg' },
    { id: 'b7', name: 'Watermelon Lemonade', slug: 'watermelon-lemonade', category: 'beverages', description: 'Refreshing watermelon lemonade', price: '4.49', calories: 200, image: '/Beverages/Watermelon-Lemonade..jpg' },
    { id: 'b8', name: 'Mango Iced Tea', slug: 'mango-iced-tea', category: 'beverages', description: 'Sweet mango flavored iced tea', price: '4.29', calories: 160, image: '/Beverages/Mango-Iced-Tea.jpg' },
    { id: 'b9', name: 'Blackberry Iced Tea', slug: 'blackberry-iced-tea', category: 'beverages', description: 'Blackberry infused iced tea', price: '4.29', calories: 150, image: '/Beverages/Blackberry-Iced-Tea.jpg' },
    { id: 'b10', name: 'Dragonfruit Iced Tea', slug: 'dragonfruit-iced-tea', category: 'beverages', description: 'Tropical dragonfruit iced tea', price: '4.29', calories: 155, image: '/Beverages/Dragonfruit-Iced-Tea.jpg' },
    { id: 'b11', name: 'Watermelon Iced Tea', slug: 'watermelon-iced-tea', category: 'beverages', description: 'Refreshing watermelon iced tea', price: '4.29', calories: 145, image: '/Beverages/Watermelon-Iced-Tea.jpg' }
];
