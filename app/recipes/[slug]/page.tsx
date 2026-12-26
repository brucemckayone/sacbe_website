/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JoinBelow, Words } from "@/components/Article";
import { getContent } from "@/lib/content";

export const revalidate = 300;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getContent("recipes", slug);
  return recipe ? { title: recipe.title, description: recipe.excerpt, alternates: { canonical: `/recipes/${slug}` } } : {};
}

export default async function Recipe({ params }: Props) {
  const { slug } = await params;
  const recipe = await getContent("recipes", slug);
  if (!recipe) notFound();
  return (
    <article className="prose">
      <h1>{recipe.title}</h1>
      {recipe.main_image && <img src={recipe.main_image} alt="" />}
      <Words>{recipe.introduction}</Words>
      <h2>Ingredients</h2>
      <ul>{(recipe.ingredients ?? []).map((i: any, n: number) => <li key={n}>{`${i.quantity} ${i.quantityType} ${i.name}`}</li>)}</ul>
      <h2>Steps</h2>
      {(recipe.steps ?? []).map((s: any, n: number) => (
        <section key={n}><h3>{s.StepTitle}</h3><Words>{s.content}</Words></section>
      ))}
      <Words>{recipe.story}</Words>
      <JoinBelow />
    </article>
  );
}
