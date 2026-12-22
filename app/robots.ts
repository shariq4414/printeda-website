
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/staff/", "/staff-login/"],
    },
    sitemap: "https://printeda.in/sitemap.xml",
    host: "https://printeda.in",
  };
}
