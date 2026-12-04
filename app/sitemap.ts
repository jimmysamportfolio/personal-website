import type { MetadataRoute } from "next";
import { POSTS } from "@/content/posts";
import { PROJECTS } from "@/content/projects";

const BASE = "https://jimmysam.ca";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "monthly", priority: 1 },
    ...POSTS.map((p) => ({ url: `${BASE}/writing/${p.slug}`, lastModified: p.date, priority: 0.8 })),
    ...PROJECTS.map((p) => ({ url: `${BASE}/project/${p.slug}`, priority: 0.6 })),
  ];
}
