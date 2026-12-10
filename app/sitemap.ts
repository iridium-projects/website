import type { MetadataRoute } from "next";
import { site } from "@/app/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [""].map((path) => ({
    url: `${site}${path}`,
    lastModified: new Date("2026-10-13"),
  }));
}
