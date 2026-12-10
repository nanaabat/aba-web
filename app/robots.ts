import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/esi"] }], sitemap: "https://abaxvi.com/sitemap.xml" };
}
