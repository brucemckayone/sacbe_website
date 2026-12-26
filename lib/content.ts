import { db } from "./firebase";

/** Recipes and articles already in the database. The site still builds and serves if it cannot be reached. */
export async function listContent(collection: "blog_posts" | "recipes") {
  try {
    const snap = await db().collection(collection).orderBy("title").limit(100).get();
    return snap.docs.map((d) => ({ slug: d.id, ...(d.data() as Record<string, any>) }) as Record<string, any>);
  } catch (error) {
    console.error(`could not list ${collection}`, (error as Error).message);
    return [];
  }
}

export async function getContent(collection: "blog_posts" | "recipes", slug: string) {
  const doc = await db().collection(collection).doc(slug).get();
  return doc.exists ? (doc.data() as Record<string, any>) : null;
}
