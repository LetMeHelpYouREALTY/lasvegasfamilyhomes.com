import { MetadataRoute } from "next";
import { generateSitemapHomeSearchUrls } from "@/lib/home-search";
import { blogPosts } from "@/lib/luxury";

/** Stable lastmod stamps by content class — never stamp every URL with "now". */
const LASTMOD = {
  core: new Date("2026-11-30"),
  service: new Date("2026-11-15"),
  neighborhood: new Date("2026-11-20"),
  homeSearch: new Date("2026-11-28"),
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.lasvegasfamilyhomes.com";

  // Core pages
  const corePages = [
    { url: baseUrl, priority: 1.0, changeFrequency: "weekly" as const },
    {
      url: `${baseUrl}/about`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/contact`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/listings`,
      priority: 0.9,
      changeFrequency: "daily" as const,
    },
    {
      url: `${baseUrl}/home-search`,
      priority: 0.9,
      changeFrequency: "daily" as const,
    },
    {
      url: `${baseUrl}/home-search/listings`,
      priority: 0.9,
      changeFrequency: "daily" as const,
    },
    {
      url: `${baseUrl}/why-berkshire-hathaway`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/market-report`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/market-update`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/market-insights`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/google-business`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/faq`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/listing-agency`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/buyer-tenant-representation`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/estate-management`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/vacation-rental-portfolio`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/off-market-listings`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/agent-partnerships`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/market-trends`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/blog`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/opt-in`,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      priority: 0.4,
      changeFrequency: "yearly" as const,
    },
    {
      url: `${baseUrl}/coming-soon`,
      priority: 0.5,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/family-homes`,
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/homes-with-yards`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/3-5-bedroom-homes`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/single-story-homes`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/pool-homes`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/master-planned-communities`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/open-houses`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/buying-a-home-in-las-vegas`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/selling-your-las-vegas-home`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/reviews`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  // Service pages
  const servicePages = [
    {
      url: `${baseUrl}/buyers`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/sellers`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/luxury-homes`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/new-construction`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/investment-properties`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/relocation`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/home-valuation`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/services`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
  ];

  // Buyer persona pages
  const buyerPersonaPages = [
    {
      url: `${baseUrl}/buyers/california-relocator`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/buyers/first-time-buyers`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/buyers/luxury-homes-las-vegas`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  // Seller persona pages
  const sellerPersonaPages = [
    {
      url: `${baseUrl}/sellers/move-up`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/sellers/downsizing`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/sellers/divorce-probate`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/sellers/relocation`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  // 55+ community sub-pages
  const fiftyPlusCommunityPages = [
    {
      url: `${baseUrl}/55-plus-communities/sun-city-summerlin`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities/sun-city-anthem`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${baseUrl}/55-plus-communities/del-webb-lake-las-vegas`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  // Neighborhood pages
  const neighborhoodPages = [
    {
      url: `${baseUrl}/neighborhoods`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/summerlin`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/henderson`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/green-valley`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/the-ridges`,
      priority: 0.8,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/southern-highlands`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/north-las-vegas`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/skye-canyon`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/centennial-hills`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/inspirada`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${baseUrl}/neighborhoods/mountains-edge`,
      priority: 0.7,
      changeFrequency: "weekly" as const,
    },
  ];

  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
    lastModified: new Date(post.date),
  }));

  // Curated listing SEO URLs only — exclude thin zip×type facets that
  // flooded GSC with "Discovered - currently not indexed" (Nov 2026 export).
  const homeSearchPages = generateSitemapHomeSearchUrls().map((path) => ({
    url: `${baseUrl}${path}`,
    priority: 0.7,
    changeFrequency: "daily" as const,
    lastModified: LASTMOD.homeSearch,
  }));

  const stamp = (
    pages: {
      url: string;
      priority: number;
      changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    }[],
    lastModified: Date,
  ) => pages.map((page) => ({ ...page, lastModified }));

  return [
    ...stamp(corePages, LASTMOD.core),
    ...stamp(servicePages, LASTMOD.service),
    ...stamp(buyerPersonaPages, LASTMOD.service),
    ...stamp(sellerPersonaPages, LASTMOD.service),
    ...stamp(fiftyPlusCommunityPages, LASTMOD.service),
    ...stamp(neighborhoodPages, LASTMOD.neighborhood),
    ...blogPages,
    ...homeSearchPages,
  ];
}
