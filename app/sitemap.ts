import type { MetadataRoute } from "next";
import { newsItems } from "@/lib/site";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mercanbrilliantschools.com.ng";
const lastModified = "2026-12-29";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/academics",
    "/admissions",
    "/apply",
    "/student-life",
    "/staff",
    "/news",
    "/contact",
    "/ict",
    "/privacy-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : route === "/admissions" ? 0.9 : 0.8,
  }));

  const newsRoutes = newsItems.map((item) => ({
    url: `${baseUrl}/news/${item.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...newsRoutes];
}
