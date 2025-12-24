import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { getPosts } from '@/lib/wordpress';

export const revalidate = 3600; // ISR: Revalidate every hour

export const metadata: Metadata = {
    title: "Important Blogs - Chili's Menu",
    description: "Essential guides for Chili's dining and catering. Learn how to customize your meals, earn rewards, and get insider tips for a better experience.",
    keywords: ['chilis blog', 'chilis guides', 'chilis tips', 'chilis dining', 'chilis catering'],
};

export default async function ImportantBlogsPage() {
    // Gracefully handle WordPress API failures
    let posts = [];
    try {
        posts = await getPosts(50);
    } catch (error) {
        console.log('WordPress API unavailable, using static content');
        posts = [];
    }

    // BlogPosting schema
    const blogPageSchema = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "name": "Chili's Menu Blog",
        "description": "Essential guides for Chili's dining and catering",
        "url": "https://chilismenu.us/important-blogs",
    };

    // Static fallback blog data
    const staticBlogs = [
        {
            title: "Chili's Menu Guide 2025: Complete Price Guide",
            excerpt: "Everything you need to know about Chili's menu for 2025, including new items and price updates.",
            category: "Menu Guides",
            date: "December 15, 2024",
            slug: "chilis-menu-guide-2025",
            featured: true
        },
        {
            title: "Best Value Meals at Chili's: Save Money",
            excerpt: "Discover the best deals and value meals at Chili's. Learn how to maximize your dollar.",
            category: "Deals & Coupons",
            date: "December 10, 2024",
            slug: "best-value-meals-chilis",
            featured: true
        },
        {
            title: "Chili's Nutrition Tips: Eat Healthier",
            excerpt: "How to make healthier choices at Chili's without sacrificing flavor.",
            category: "Nutrition",
            date: "December 5, 2024",
            slug: "chilis-nutrition-tips",
            featured: true
        },
        {
            title: "Chili's Bowl Menu Guide with Prices & Nutrition",
            excerpt: "Complete guide to Chili's bowl options with nutritional information.",
            category: "Menu Guides",
            date: "November 28, 2024",
            slug: "chilis-bowl-menu-guide",
            featured: false
        },
        {
            title: "Chili's Christmas Eve Hours 2024",
            excerpt: "Find out Chili's operating hours during the holiday season.",
            category: "Store Hours",
            date: "November 20, 2024",
            slug: "chilis-christmas-eve-hours",
            featured: false
        },
        {
            title: "Chili's Catering Menu 2025: Feed Your Group",
            excerpt: "Everything you need to know about Chili's catering services and pricing.",
            category: "Catering",
            date: "November 15, 2024",
            slug: "chilis-catering-menu-2025",
            featured: false
        },
    ];

    const displayPosts = posts.length > 0 ? posts : staticBlogs;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPageSchema) }}
            />

            <div className="min-h-screen bg-white">
                {/* Hero Section - Chili's Red */}
                <section className="bg-gradient-to-b from-[#EE2722] to-[#D01F1A] text-white py-20">
                    <div className="container-custom text-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                            Important Blogs
                        </h1>
                        <p className="text-xl md:text-2xl opacity-95 max-w-3xl mx-auto font-light">
                            Essential guides for Chili's dining and catering
                        </p>
                    </div>
                </section>

                {/* Intro Text Section - White Background */}
                <section className="py-12 bg-gray-50">
                    <div className="container-custom max-w-5xl">
                        <p className="text-center text-lg text-gray-700 leading-relaxed">
                            Explore our curated collection of guides and articles about <strong>Chili's menu, pricing</strong>, and tips.
                            Learn how to customize your <strong>meals and earn rewards</strong>, get exclusive <strong>dietary strategies</strong>,
                            and learn how to <strong>save money & eat healthier</strong>. Use our guides to master <strong>Chili's nutrition</strong>,
                            find nutrition-focused menu hacks, and discover new favorite combinations.
                        </p>
                    </div>
                </section>

                {/* Blog Cards Grid - Clean White Design */}
                <section className="py-16 bg-white">
                    <div className="container-custom">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {displayPosts.map((post: any, index: number) => {
                                const isWordPressPost = post.featuredImage;
                                const postTitle = isWordPressPost ? post.title : post.title;
                                const postExcerpt = isWordPressPost ? post.excerpt?.replace(/<[^>]*>/g, '') : post.excerpt;
                                const postCategory = isWordPressPost ? post.categories?.nodes[0]?.name : post.category;
                                const postDate = isWordPressPost ? new Date(post.date).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric'
                                }) : post.date;
                                const postSlug = isWordPressPost ? post.slug : post.slug;
                                const isFeatured = isWordPressPost ? index < 3 : post.featured;

                                return (
                                    <div key={index} className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                                        {/* Featured Badge */}
                                        {isFeatured && (
                                            <div className="absolute top-3 left-3 z-10 bg-[#EE2722] text-white px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wide">
                                                Featured
                                            </div>
                                        )}

                                        {/* Image */}
                                        <div className="aspect-video relative overflow-hidden bg-gray-100">
                                            {isWordPressPost && post.featuredImage?.node?.sourceUrl ? (
                                                <Image
                                                    src={post.featuredImage.node.sourceUrl}
                                                    alt={postTitle}
                                                    width={600}
                                                    height={400}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-[#EE2722] to-[#D01F1A] flex items-center justify-center">
                                                    <span className="text-white text-3xl font-bold">Chili's</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="p-6">
                                            {/* Category Badge */}
                                            {postCategory && (
                                                <div className="mb-3">
                                                    <span className="inline-block px-3 py-1 bg-red-50 text-[#EE2722] rounded-md text-xs font-semibold uppercase tracking-wide">
                                                        {postCategory}
                                                    </span>
                                                </div>
                                            )}

                                            {/* Title */}
                                            <h3 className="text-xl font-bold mb-3 text-gray-900 line-clamp-2 group-hover:text-[#EE2722] transition-colors">
                                                {postTitle}
                                            </h3>

                                            {/* Excerpt */}
                                            <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                                                {postExcerpt}
                                            </p>

                                            {/* Footer */}
                                            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                                                <Link
                                                    href={`/blog/${postSlug}`}
                                                    className="text-[#EE2722] font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                                                >
                                                    Read More
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </Link>
                                                <span className="text-xs text-gray-500">
                                                    {postDate}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-white">
                    <div className="container-custom text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
                            Explore More Chili's Resources
                        </h2>
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                            Maximize your Chili's experience with our complete guides, tools, and support resources.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/coupons"
                                className="inline-block bg-[#EE2722] hover:bg-[#D01F1A] text-white px-10 py-3 rounded-md font-semibold transition-colors"
                            >
                                Get Latest Coupons & Offers
                            </Link>
                            <Link
                                href="/menu-prices"
                                className="inline-block border-2 border-[#EE2722] text-[#EE2722] hover:bg-[#EE2722] hover:text-white px-10 py-3 rounded-md font-semibold transition-all"
                            >
                                View Full Menu & Prices
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
