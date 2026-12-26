/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JoinBelow, Words } from "@/components/Article";
import { getContent } from "@/lib/content";

export const revalidate = 300;
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getContent("blog_posts", slug);
  return post ? { title: post.title, description: post.excerpt, alternates: { canonical: `/posts/${slug}` } } : {};
}

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = await getContent("blog_posts", slug);
  if (!post) notFound();
  return (
    <article className="prose">
      <h1>{post.title}</h1>
      {post.main_image && <img src={post.main_image} alt="" />}
      <Words>{post.content}</Words>
      <JoinBelow />
    </article>
  );
}
