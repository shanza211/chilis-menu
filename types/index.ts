// WordPress Types
export interface WPImage {
    node?: {
        sourceUrl: string;
        altText?: string;
        mediaDetails?: {
            width?: number;
            height?: number;
        };
    };
}

export interface WPCategory {
    id: string;
    name: string;
    slug: string;
}

export interface WPSeo {
    title?: string;
    metaDesc?: string;
    canonical?: string;
    opengraphTitle?: string;
    opengraphDescription?: string;
    opengraphImage?: {
        sourceUrl: string;
    };
    twitterTitle?: string;
    twitterDescription?: string;
    twitterImage?: {
        sourceUrl: string;
    };
    schema?: {
        raw: string;
    };
}

// Menu Item Types
export interface MenuItemSize {
    name: string;
    price: string;
    calories?: number;
}

export interface MenuItemFields {
    price?: string;
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
    allergens?: string[];
    ingredients?: string;
    sizes?: MenuItemSize[];
    description?: string;
}

export interface MenuItem {
    id: string;
    title: string;
    slug: string;
    excerpt?: string;
    content?: string;
    featuredImage?: WPImage;
    menuItemFields?: MenuItemFields;
    menuCategories?: {
        nodes: WPCategory[];
    };
    seo?: WPSeo;
}

export interface MenuCategory {
    id: string;
    name: string;
    slug: string;
    description?: string;
    count?: number;
    menuItems?: {
        nodes: MenuItem[];
    };
}

// Blog Post Types
export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt?: string;
    content?: string;
    date: string;
    modified?: string;
    featuredImage?: WPImage;
    categories?: {
        nodes: WPCategory[];
    };
    seo?: WPSeo;
}

// Coupon Types
export interface CouponFields {
    code: string;
    expiryDate: string;
    description?: string;
    discount?: string;
}

export interface Coupon {
    id: string;
    title: string;
    excerpt?: string;
    couponFields?: CouponFields;
}

// Page Types
export interface WPPage {
    id: string;
    title: string;
    slug: string;
    content?: string;
    seo?: WPSeo;
}

// Homepage Data
export interface HomepageData {
    pageData: WPPage | null;
    featuredMenuItems: MenuItem[];
    recentPosts: BlogPost[];
}

// Contact Form Types
export interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

// Meal Planner Types
export interface MealItem {
    id: string;
    title: string;
    price: number;
    calories: number;
    quantity: number;
    image?: string;
}

export type GoalMode = 'cutting' | 'bulking' | 'maintenance';

export interface MealPlan {
    items: MealItem[];
    goalMode: GoalMode;
    targetCalories: number;
    totalPrice: number;
    totalCalories: number;
}
