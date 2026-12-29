import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const base = siteConfig.siteUrl
    ? siteConfig.siteUrl.replace(/\/$/, "")
    : undefined;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/registrations/"],
    },
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
