import type { MetadataRoute } from "next";

import { caseStudies } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url.href,
    },

    ...caseStudies.map((study) => ({
      url: new URL(`/projects/${study.slug}`, site.url).href,
    })),
  ];
}
