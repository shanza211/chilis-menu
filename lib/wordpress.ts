import { GraphQLClient } from 'graphql-request';

const endpoint = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'https://your-wordpress-site.com/graphql';

export const graphQLClient = new GraphQLClient(endpoint, {
  headers: {
    'Content-Type': 'application/json',
  },
});

// GraphQL Queries
export const GET_MENU_CATEGORIES = `
  query GetMenuCategories {
    menuCategories(first: 100) {
      nodes {
        id
        name
        slug
        description
        count
        menuItems {
          nodes {
            id
            title
            slug
            excerpt
            featuredImage {
              node {
                sourceUrl
                altText
              }
            }
            menuItemFields {
              price
              calories
              description
            }
          }
        }
      }
    }
  }
`;

export const GET_MENU_ITEM_BY_SLUG = `
  query GetMenuItemBySlug($slug: ID!) {
    menuItem(id: $slug, idType: SLUG) {
      id
      title
      slug
      content
      excerpt
      featuredImage {
        node {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
      }
      menuItemFields {
        price
        calories
        protein
        carbs
        fat
        allergens
        ingredients
        sizes {
          name
          price
          calories
        }
      }
      seo {
        title
        metaDesc
        canonical
        opengraphTitle
        opengraphDescription
        opengraphImage {
          sourceUrl
        }
        twitterTitle
        twitterDescription
        twitterImage {
          sourceUrl
        }
        schema {
          raw
        }
      }
      menuCategories {
        nodes {
          id
          name
          slug
        }
      }
    }
  }
`;

export const GET_ALL_MENU_ITEMS = `
  query GetAllMenuItems {
    menuItems(first: 1000) {
      nodes {
        id
        title
        slug
        excerpt
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        menuItemFields {
          price
          calories
          description
        }
        menuCategories {
          nodes {
            id
            name
            slug
          }
        }
      }
    }
  }
`;

export const GET_POSTS = `
  query GetPosts($first: Int = 20) {
    posts(first: $first, where: { orderby: { field: DATE, order: DESC } }) {
      nodes {
        id
        title
        slug
        excerpt
        date
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        categories {
          nodes {
            name
            slug
          }
        }
        seo {
          title
          metaDesc
          opengraphImage {
            sourceUrl
          }
        }
      }
    }
  }
`;

export const GET_POST_BY_SLUG = `
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      id
      title
      slug
      content
      excerpt
      date
      modified
      featuredImage {
        node {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
      }
      categories {
        nodes {
          name
          slug
        }
      }
      seo {
        title
        metaDesc
        canonical
        opengraphTitle
        opengraphDescription
        opengraphImage {
          sourceUrl
        }
        twitterTitle
        twitterDescription
        twitterImage {
          sourceUrl
        }
        schema {
          raw
        }
      }
    }
  }
`;

export const GET_COUPONS = `
  query GetCoupons {
    coupons(first: 100) {
      nodes {
        id
        title
        excerpt
        couponFields {
          code
          expiryDate
          description
          discount
        }
      }
    }
  }
`;

export const GET_PAGE_BY_SLUG = `
  query GetPageBySlug($slug: ID!) {
    page(id: $slug, idType: URI) {
      id
      title
      slug
      content
      seo {
        title
        metaDesc
        canonical
        schema {
          raw
        }
      }
    }
  }
`;

export const GET_HOMEPAGE_DATA = `
  query GetHomepageData {
    page(id: "home", idType: URI) {
      id
      title
      content
      seo {
        title
        metaDesc
        canonical
        opengraphTitle
        opengraphDescription
        opengraphImage {
          sourceUrl
        }
        schema {
          raw
        }
      }
    }
    menuItems(first: 8, where: { orderby: { field: MENU_ORDER, order: ASC } }) {
      nodes {
        id
        title
        slug
        excerpt
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        menuItemFields {
          price
          calories
        }
      }
    }
    posts(first: 3, where: { orderby: { field: DATE, order: DESC } }) {
      nodes {
        id
        title
        slug
        excerpt
        date
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
`;

// Helper functions
export async function getMenuCategories() {
  try {
    const data: any = await graphQLClient.request(GET_MENU_CATEGORIES);
    return data.menuCategories.nodes;
  } catch (error) {
    console.error('Error fetching menu categories:', error);
    return [];
  }
}

export async function getAllMenuItems() {
  try {
    const data: any = await graphQLClient.request(GET_ALL_MENU_ITEMS);
    return data.menuItems.nodes;
  } catch (error) {
    console.error('Error fetching menu items:', error);
    return [];
  }
}

export async function getMenuItemBySlug(slug: string) {
  try {
    const data: any = await graphQLClient.request(GET_MENU_ITEM_BY_SLUG, { slug });
    return data.menuItem;
  } catch (error) {
    console.error('Error fetching menu item:', error);
    return null;
  }
}

export async function getPosts(first = 20) {
  try {
    const data: any = await graphQLClient.request(GET_POSTS, { first });
    return data.posts.nodes;
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  try {
    const data: any = await graphQLClient.request(GET_POST_BY_SLUG, { slug });
    return data.post;
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

export async function getCoupons() {
  try {
    const data: any = await graphQLClient.request(GET_COUPONS);
    return data.coupons.nodes;
  } catch (error) {
    console.error('Error fetching coupons:', error);
    return [];
  }
}

export async function getPageBySlug(slug: string) {
  try {
    const data: any = await graphQLClient.request(GET_PAGE_BY_SLUG, { slug });
    return data.page;
  } catch (error) {
    console.error('Error fetching page:', error);
    return null;
  }
}

// Import local data for fallback
import { chilisMenuItems } from './chilis-menu-data';

export async function getHomepageData() {
  // Return static data directly to avoid fetch failures
  const featuredItems = chilisMenuItems
    .filter(item => item.category === 'featured-items')
    .slice(0, 8)
    .map(item => ({
      id: item.id,
      title: item.name,
      slug: item.slug,
      excerpt: item.description,
      featuredImage: {
        node: {
          sourceUrl: item.image || '/chilis-logo.png', // Fallback image
          altText: item.name
        }
      },
      menuItemFields: {
        price: item.price,
        calories: item.calories
      }
    }));

  return {
    pageData: {
      seo: {
        title: "Chili's Menu With Prices (December 2025)",
        metaDesc: "View the complete Chili's Grill & Bar menu with prices, nutrition, and latest specials. Find your favorite burgers, ribs, and fajitas."
      }
    },
    featuredMenuItems: featuredItems,
    recentPosts: [],
  };
}
