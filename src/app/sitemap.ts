import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://shapsoftech.com";
  const pages = ["/", "/services", "/solutions", "/technologies", "/about", "/portfolio", "/careers", "/contact"];
  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: page === "/" ? 1 : 0.8,
  }));
}
