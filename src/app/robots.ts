import type { MetadataRoute } from "next";
import { site, canIndex } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    ...(canIndex && {
      sitemap: new URL("/sitemap.xml", site.url).href,
    }),
  };
}
