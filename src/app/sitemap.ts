import type { MetadataRoute } from "next";
import { siteUrl, revision } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/`, lastModified: revision.date, changeFrequency: "monthly", priority: 1 }];
}
