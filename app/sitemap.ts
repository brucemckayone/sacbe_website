import type { MetadataRoute } from "next";
import { listContent } from "@/lib/content";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.sacbe-ceremonial-cacao.com";
  const [recipes, posts] = await Promise.all([listContent("recipes"), listContent("blog_posts")]);
  return ["", "/about", "/wholesale", "/facilitators", "/resources", "/legal/returns", "/legal/privacy", ...recipes.map((r) => `/recipes/${r.slug}`), ...posts.map((p) => `/posts/${p.slug}`)].map((path) => ({ url: base + path }));
}
