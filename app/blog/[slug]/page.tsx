import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getPostBySlug, getPosts } from '@/lib/wordpress';
import { notFound } from 'next/navigation';

export const revalidate = 3600; // ISR: Revalidate every hour

export async function generateStaticParams() {
    const posts = await getPosts(100);

    return posts.map((post: any) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const post = await getPostBySlug(params.slug);

    if (!post) {
        return {
            title: 'Blog Post Not Found',
        };
    }

    if (post.seo) {
        return {
            title: post.seo.title || post.title,
            description: post.seo.metaDesc || post.excerpt,
            openGraph: {
                title: post.seo.opengraphTitle || post.seo.title,
                description: post.seo.opengraphDescription || post.seo.metaDesc,
                images: post.seo.opengraphImage?.sourceUrl ? [post.seo.opengraphImage.sourceUrl] : [],
                type: 'article',
                publishedTime: post.date,
                modifiedTime: post.modified,
            },
            twitter: {
                card: 'summary_large_image',
                title: post.seo.twitterTitle || post.seo.title,
                description: post.seo.twitterDescription || post.seo.metaDesc,
                images: post.seo.twitterImage?.sourceUrl ? [post.seo.twitterImage.sourceUrl] : [],
            },
        };
    }

    return {
        title: `${post.title} - Chili's Menu Blog`,
        description: post.excerpt || `Read our guide about ${post.title}`,
    };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = await getPostBySlug(params.slug);

    if (!post) {
        notFound();
    }

    // BlogPosting Schema
    const blogPostSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": post.title,
        "description": post.excerpt?.replace(/<[^>]*>/g, ''),
        "image": post.featuredImage?.node?.sourceUrl,
        "datePublished": post.date,
        "dateModified": post.modified || post.date,
        "author": {
            "@type": "Organization",
            "name": "Chili's Menu Team"
        },
        "publisher": {
            "@type": "Organization",
            "name": "Chili's Menu",
            "logo": {
                "@type": "ImageObject",
                "url": "https://chilismenu.us/logo.png"
            }
        },
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": `https://chilismenu.us/blog/${post.slug}`
        }
    };

    return (
        <>
            {/* Inject Yoast Schema if available */}
            {post.seo?.schema?.raw && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: post.seo.schema.raw }}
                />
            )}

            {/* BlogPosting Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema) }}
            />

            <div className="min-h-screen bg-gray-50">
                {/* Breadcrumbs */}
                <div className="bg-white border-b">
                    <div className="container-custom py-4">
                        <nav className="flex items-center text-sm text-gray-600">
                            <Link href="/" className="hover:text-[var(--chilis-red)]">Home</Link>
                            <span className="mx-2">/</span>
                            <Link href="/important-blogs" className="hover:text-[var(--chilis-red)]">Blogs</Link>
                            <span className="mx-2">/</span>
                            <span className="text-gray-900 font-semibold line-clamp-1">{post.title}</span>
                        </nav>
                    </div>
                </div>

                {/* Article Header */}
                <article className="section bg-white">
                    <div className="container-custom max-w-4xl">
                        {/* Category & Date */}
                        <div className="flex items-center gap-4 mb-6">
                            {post.categories?.nodes && post.categories.nodes.length > 0 && (
                                <span className="inline-block px-4 py-1 bg-[var(--chilis-red)] text-white rounded-full text-sm font-semibold">
                                    {post.categories.nodes[0].name}
                                </span>
                            )}
                            <time className="text-gray-600 text-sm">
                                Published: {new Date(post.date).toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </time>
                            {post.modified && post.modified !== post.date && (
                                <span className="text-gray-600 text-sm">
                                    • Updated: {new Date(post.modified).toLocaleDateString('en-US', {
                                        month: 'long',
                                        day: 'numeric',
                                        year: 'numeric'
                                    })}
                                </span>
                            )}
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 gradient-text">
                            {post.title}
                        </h1>

                        {/* Excerpt */}
                        {post.excerpt && (
                            <div
                                className="text-xl text-gray-600 mb-8 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: post.excerpt }}
                            />
                        )}

                        {/* Featured Image */}
                        {post.featuredImage?.node?.sourceUrl && (
                            <div className="image-wrapper aspect-video rounded-2xl overflow-hidden shadow-2xl mb-12">
                                <Image
                                    src={post.featuredImage.node.sourceUrl}
                                    alt={post.featuredImage.node.altText || post.title}
                                    width={post.featuredImage.node.mediaDetails?.width || 1200}
                                    height={post.featuredImage.node.mediaDetails?.height || 630}
                                    className="object-cover w-full h-full"
                                    priority
                                />
                            </div>
                        )}

                        {/* Article Content */}
                        <div
                            className="prose prose-lg max-w-none mb-12"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                            style={{
                                fontSize: '1.125rem',
                                lineHeight: '1.75',
                            }}
                        />

                        {/* Last Updated Badge */}
                        {post.modified && (
                            <div className="inline-block px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-600 mb-8">
                                📅 Last Updated: {new Date(post.modified).toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </div>
                        )}

                        {/* Share & Navigation */}
                        <div className="border-t border-b py-8 mb-8">
                            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                                <Link href="/important-blogs" className="btn btn-outline">
                                    ← Back to All Blogs
                                </Link>
                                <div className="flex gap-3">
                                    <Link href="/menu-prices" className="btn btn-primary">
                                        View Menu
                                    </Link>
                                    <Link href="/coupons" className="btn btn-secondary">
                                        Get Coupons
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Tags/Categories */}
                        {post.categories?.nodes && post.categories.nodes.length > 0 && (
                            <div className="mb-12">
                                <h3 className="text-sm font-semibold text-gray-600 mb-3">TOPICS:</h3>
                                <div className="flex flex-wrap gap-2">
                                    {post.categories.nodes.map((category: any) => (
                                        <Link
                                            key={category.slug}
                                            href={`/important-blogs?category=${category.slug}`}
                                            className="px-4 py-2 bg-gray-100 hover:bg-[var(--chilis-cream)] rounded-full text-sm font-medium transition-colors"
                                        >
                                            {category.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </article>

                {/* Related Posts Section */}
                <section className="section bg-gray-50">
                    <div className="container-custom">
                        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center gradient-text">
                            Related Articles
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Placeholder - would be populated with related posts from WordPress */}
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="blog-card">
                                    <div className="image-wrapper aspect-video bg-gradient-to-br from-[var(--chilis-red)] to-[var(--chilis-dark-red)]"></div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold mb-2">Related Article {i}</h3>
                                        <p className="text-gray-600 text-sm mb-4">
                                            Discover more about Chili's menu and pricing...
                                        </p>
                                        <span className="text-[var(--chilis-red)] font-semibold text-sm">
                                            Read More →
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="section bg-gradient-to-br from-[var(--chilis-red)] to-[var(--chilis-dark-red)] text-white">
                    <div className="container-custom text-center max-w-3xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">
                            Ready to Order from Chili's?
                        </h2>
                        <p className="text-xl mb-8 opacity-90">
                            Browse our complete menu, calculate nutrition, and find the best deals
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/menu-prices" className="btn bg-white text-[var(--chilis-red)] hover:bg-gray-100">
                                View Full Menu
                            </Link>
                            <Link href="/meal-planner" className="btn border-2 border-white text-white hover:bg-white hover:text-[var(--chilis-red)]">
                                Try Meal Planner
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
