import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { products } from "@/content/products";
import { absoluteUrl } from "@/lib/site";

// bump when page content changes materially; Google uses it to decide what to re-crawl
const lastModified = new Date("2026-11-05");

// The home page ("Insights") and the blog index list the newest articles, so they change whenever a post is added.
const newestPost = posts.reduce((latest, p) => (p.published > latest ? p.published : latest), "");
const listingModified = newestPost && new Date(newestPost) > lastModified ? new Date(newestPost) : lastModified;
const listsPosts = new Set(["/", "/blog"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: "daily" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "monthly" },
    { path: "/products", priority: 0.9, changeFrequency: "monthly" },
    ...products.map((p) => ({ path: `/products/${p.slug}`, priority: 0.9, changeFrequency: "monthly" as const })),
    { path: "/products/other-chemicals", priority: 0.7, changeFrequency: "monthly" },
    { path: "/product-catalog", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
    { path: "/sourcing-supply", priority: 0.8, changeFrequency: "monthly" },
    { path: "/quality", priority: 0.7, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/blog", priority: 0.7, changeFrequency: "daily" },
    { path: "/ds-developers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/chemical-prices", priority: 0.8, changeFrequency: "daily" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
    { path: "/disclaimer", priority: 0.2, changeFrequency: "yearly" },
  ];
  return [
    ...pages.map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: listsPosts.has(p.path) ? listingModified : lastModified,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: new Date(p.published),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
