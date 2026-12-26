import type { Metadata } from "next";
import { listContent } from "@/lib/content";

export const revalidate = 300;
export const metadata: Metadata = { title: "Recipes and reading", description: "Recipes and articles for your cacao journey." };

export default async function Resources() {
  const [recipes, posts] = await Promise.all([listContent("recipes"), listContent("blog_posts")]);
  const list = (items: Record<string, any>[], base: string) => (
    <ul className="listing">
      {items.map((i) => (
        <li key={i.slug}><h2><a href={`/${base}/${i.slug}`}>{i.title}</a></h2><p>{i.excerpt}</p></li>
      ))}
    </ul>
  );
  return (
    <div className="prose">
      <h1>Resources for your cacao journey</h1>
      {recipes.length > 0 && <><h2>Recipes</h2>{list(recipes, "recipes")}</>}
      {posts.length > 0 && <><h2>Reading</h2>{list(posts, "posts")}</>}
    </div>
  );
}
