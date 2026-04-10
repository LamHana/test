"use client";
import BlogComponent from "@/components/blogs/blog-component";
import type { BlogCategory } from "@/lib/blog-api";

export default function MainPage({
  category,
  categories,
}: {
  category: string;
  categories: BlogCategory[];
}) {
  return <BlogComponent category={category} categories={categories} />;
}
