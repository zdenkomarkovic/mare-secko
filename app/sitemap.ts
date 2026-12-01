import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { SERVICES } from "@/lib/data/services";
import { CITIES, cityPath } from "@/lib/data/cities";
import { POSTS } from "@/lib/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly",
    lastModified: Date = now,
  ) => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency, priority });

  return [
    page("", 1, "weekly"),
    page("/usluge", 0.9),
    ...SERVICES.map((s) => page(`/usluge/${s.slug}`, 0.9)),
    page("/podrucje-rada", 0.7),
    ...CITIES.map((c) => page(cityPath(c.slug), 0.7)),
    page("/blog", 0.6, "weekly"),
    ...POSTS.map((p) => page(`/blog/${p.slug}`, 0.6, "monthly", new Date(p.date))),
    page("/o-nama", 0.5),
    page("/kontakt", 0.8),
  ];
}
