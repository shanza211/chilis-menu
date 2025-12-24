/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://chilismenu.us',
    generateRobotsTxt: true,
    generateIndexSitemap: false,
    exclude: ['/api/*', '/_next/*', '/admin/*'],
    robotsTxtOptions: {
        policies: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/_next/', '/admin/'],
            },
        ],
        additionalSitemaps: [
            `${process.env.NEXT_PUBLIC_SITE_URL || 'https://chilismenu.us'}/sitemap.xml`,
        ],
    },
    transform: async (config, path) => {
        // Custom priority for different pages
        let priority = 0.7;
        let changefreq = 'weekly';

        if (path === '/') {
            priority = 1.0;
            changefreq = 'daily';
        } else if (path.includes('/menu-prices') || path.includes('/coupons')) {
            priority = 0.9;
            changefreq = 'daily';
        } else if (path.includes('/menu/') || path.includes('/blog/')) {
            priority = 0.8;
            changefreq = 'weekly';
        } else if (path.includes('/privacy-policy') || path.includes('/terms-and-conditions')) {
            priority = 0.3;
            changefreq = 'monthly';
        }

        return {
            loc: path,
            changefreq,
            priority,
            lastmod: new Date().toISOString(),
        };
    },
};
