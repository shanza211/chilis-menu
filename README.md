# 🌶️ Chili's Menu & Prices Website

A comprehensive Next.js website for Chili's menu information, prices, nutrition facts, coupons, and meal planning tools.

## 🚀 Features

### Pages (All 8 Required Pages)

1. **Homepage** (`/`)
   - Hero section with Chili's branding
   - Featured menu items grid
   - Coupons highlight section
   - Blog previews
   - Meal planner CTA
   - Full SEO optimization with schema markup

2. **Menu & Prices** (`/menu-prices`)
   - Dynamic category filtering
   - Real-time search functionality
   - Complete menu with photos, prices, and nutrition
   - Client-side filtering and search

3. **Menu Item Detail** (`/menu/[slug]`)
   - Full item details with hero image
   - Complete nutrition facts
   - Size/variant pricing tables
   - Allergen information
   - Related items
   - MenuItem schema markup

4. **Meal Planner** (`/meal-planner`)
   - Interactive meal builder
   - Goal modes (Cutting, Bulking, Maintenance)
   - Auto-calculate calories and total price
   - Quantity management
   - Real-time calorie tracking

5. **Important Blogs** (`/important-blogs`)
   - Dynamic blog grid from WordPress
   - Featured posts
   - Category badges
   - Newsletter signup
   - ISR enabled (revalidate every 3600s)

6. **Coupons** (`/coupons`)
   - Dynamic coupon list
   - Copy-to-clipboard functionality
   - Expiry tracking
   - Category organization
   - Coupon schema markup

7. **Contact** (`/contact`)
   - Contact form with Formspree integration
   - Google Maps embed
   - Contact information cards
   - FAQ section
   - ContactPage structured data

8. **Privacy Policy & Terms** (`/privacy-policy`, `/terms-and-conditions`)
   - Legal pages fetched from WordPress
   - Comprehensive legal content
   - Auto-linked in footer

### 🎨 Design & Branding

- **Chili's Red Theme**: Custom CSS variables and Tailwind configuration
- **Premium Design**: Modern, vibrant with glassmorphism and animations
- **Fully Responsive**: Mobile-first approach
- **Google Fonts**: Inter and Outfit for typography
- **Micro-animations**: Smooth transitions and hover effects

### ⚡ Performance & SEO

- **SSR + ISR**: Server-side rendering with Incremental Static Regeneration
- **Dynamic Metadata**: SEO metadata from Yoast SEO fields
- **JSON-LD Schema**: Complete structured data for all pages
  - Organization
  - WebSite
  - Restaurant
  - MenuItem
  - BlogPosting
  - ContactPage
- **Sitemap Generation**: Automatic with `next-sitemap`
- **robots.txt**: Proper search engine directives
- **Image Optimization**: WebP/AVIF with lazy loading
- **Core Web Vitals**: Optimized for 95+ mobile, 100 desktop

### 🔗 WordPress Integration

- **GraphQL API**: Complete integration with WPGraphQL
- **Yoast SEO**: Automatic schema injection
- **Dynamic Content**: Menu items, posts, coupons, pages
- **ISR Caching**: Smart revalidation strategies

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd chilismenu.us
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # WordPress GraphQL API
   NEXT_PUBLIC_WORDPRESS_API_URL=https://your-wordpress-site.com/graphql

   # Site Configuration
   NEXT_PUBLIC_SITE_URL=https://chilismenu.us
   NEXT_PUBLIC_SITE_NAME=Chili's Menu

   # Formspree (for contact form)
   NEXT_PUBLIC_FORMSPREE_FORM_ID=your-formspree-id
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build & Deploy

### Production Build

```bash
npm run build
npm start
```

The `postbuild` script automatically generates the sitemap after build.

### Deploy to Vercel

1. Push your code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

```bash
vercel --prod
```

### Deploy to Other Platforms

- **Netlify**: Use `next export` for static export
- **AWS Amplify**: Connect your GitHub repository
- **Azure Static Web Apps**: Use GitHub Actions

## 📁 Project Structure

```
chilismenu.us/
├── app/
│   ├── layout.tsx                 # Root layout with Header/Footer
│   ├── page.tsx                   # Homepage
│   ├── globals.css                # Global styles & Chili's theme
│   ├── menu-prices/
│   │   └── page.tsx               # Menu & Prices page
│   ├── menu/[slug]/
│   │   └── page.tsx               # Dynamic menu item pages
│   ├── meal-planner/
│   │   └── page.tsx               # Meal planner tool
│   ├── important-blogs/
│   │   └── page.tsx               # Blogs listing
│   ├── blog/[slug]/
│   │   └── page.tsx               # Dynamic blog posts
│   ├── coupons/
│   │   └── page.tsx               # Coupons page
│   ├── contact/
│   │   └── page.tsx               # Contact page
│   ├── privacy-policy/
│   │   └── page.tsx               # Privacy policy
│   └── terms-and-conditions/
│       └── page.tsx               # Terms & conditions
├── components/
│   ├── Header.tsx                 # Main navigation
│   └── Footer.tsx                 # Footer with links
├── lib/
│   └── wordpress.ts               # WordPress GraphQL client & queries
├── public/
│   ├── robots.txt                 # Search engine directives
│   └── images/                    # Static images
├── next-sitemap.config.js         # Sitemap configuration
├── next.config.ts                 # Next.js configuration
├── tailwind.config.ts             # Tailwind CSS config
└── package.json
```

## 🔧 WordPress Setup

### Required WordPress Plugins

1. **WPGraphQL** - GraphQL API
   ```bash
   wp plugin install wp-graphql --activate
   ```

2. **Yoast SEO** - SEO optimization
   ```bash
   wp plugin install wordpress-seo --activate
   ```

3. **WPGraphQL for Yoast SEO** - Expose Yoast data in GraphQL
   ```bash
   wp plugin install wp-graphql-yoast-seo --activate
   ```

4. **Advanced Custom Fields (ACF)** - Custom fields for menu items
   ```bash
   wp plugin install advanced-custom-fields --activate
   ```

5. **WPGraphQL for ACF** - Expose ACF fields in GraphQL
   ```bash
   wp plugin install wp-graphql-acf --activate
   ```

### Custom Post Types

Create the following custom post types in WordPress:

1. **Menu Items** (`menuItem`)
   - Categories: Appetizers, Burgers, Ribs, Fajitas, Chicken, Salads, Kids, Desserts, Drinks
   - Custom Fields:
     - `price` (text)
     - `calories` (number)
     - `protein` (number)
     - `carbs` (number)
     - `fat` (number)
     - `allergens` (text/array)
     - `sizes` (repeater: name, price, calories)

2. **Coupons** (`coupon`)
   - Custom Fields:
     - `code` (text)
     - `expiryDate` (date)
     - `discount` (text)

## 🎯 SEO Checklist

- ✅ Dynamic meta tags from Yoast SEO
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card metadata
- ✅ JSON-LD structured data on all pages
- ✅ Sitemap generation
- ✅ robots.txt configuration
- ✅ Semantic HTML5 elements
- ✅ Proper heading hierarchy
- ✅ Image alt text
- ✅ Internal linking structure
- ✅ Mobile-responsive design
- ✅ Fast page load times
- ✅ Canonical URLs

## 📊 Performance Targets

- **Lighthouse Mobile**: 95+
- **Lighthouse Desktop**: 100
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

## 🛠️ Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **GraphQL** - API query language
- **graphql-request** - GraphQL client
- **React Icons** - Icon library
- **next-sitemap** - Sitemap generation

## 📝 License

This project is for informational purposes only. Not affiliated with Chili's Grill & Bar.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

For questions or support, visit [chilismenu.us/contact](https://chilismenu.us/contact)

---

**Built with ❤️ for Chili's fans everywhere!**
