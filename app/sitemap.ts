import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/research", "/work", "/about", "/careers"].map((p) => ({ url: `https://abaxvi.com${p}` }));
}
