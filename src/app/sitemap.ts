import type { MetadataRoute } from "next";

const paths = ["/", "/about", "/services", "/team", "/news", "/health-information", "/contact", "/privacy", "/accessibility"];

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!origin) return [];
  return paths.map((path, index): MetadataRoute.Sitemap[number] => ({
    url: new URL(path, origin).toString(),
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.7,
  }));
}
