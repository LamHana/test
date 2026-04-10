"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import type { Blog, BlogCategory } from "@/lib/blog-api";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB");
}

function Thumbnail({ src, alt, className }: { src?: string; alt?: string; className: string }) {
  return src ? (
    <img
      src={src}
      alt={alt ?? ""}
      loading="lazy"
      className={`h-full w-full object-cover ${className}`}
    />
  ) : (
    <div className={`bg-muted h-full w-full ${className}`} />
  );
}

function CategoryBadges({
  categoryIds,
  categories,
}: {
  categoryIds?: string[];
  categories: BlogCategory[];
}) {
  if (!categoryIds?.length) return null;
  return (
    <div className="flex flex-wrap gap-1">
      {categoryIds.map((id) => (
        <Button
          key={id}
          className="bg-primary text-primary-foreground hover:bg-primary/80 h-[22px] w-fit rounded-[4px] px-2 text-xs"
        >
          {categories.find((c) => c.id === id)?.name ?? id}
        </Button>
      ))}
    </div>
  );
}

export default function BlogViewDesktop({
  data,
  categories = [],
}: {
  data: Blog[];
  categories?: BlogCategory[];
}) {
  const [featured, ...rest] = data;

  return (
    <motion.div
      viewport={{ once: true }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1 }}
      className="flex flex-col gap-[128px] pb-20"
    >
      {/* Featured + Sidebar */}
      <div className="flex justify-between gap-[29px] max-lg:gap-5">
        {/* Featured Blog (Left) */}
        <div className={`flex flex-col gap-2 ${data.length <= 1 ? "w-full" : "w-1/2"}`}>
          <Link
            href={`/blogs/detail/${featured.slug}`}
            className={`w-full ${data.length <= 1 ? "h-[500px]" : "h-[320px]"}`}
          >
            <Thumbnail src={featured.thumbnail} alt={featured.name} className="rounded-[16px]" />
          </Link>
          <div className="mt-1">
            <CategoryBadges categoryIds={featured.categoryIds} categories={categories} />
          </div>
          <Link
            href={`/blogs/detail/${featured.slug}`}
            className="text-primary line-clamp-2 text-xl leading-[24px] font-semibold hover:underline"
          >
            {featured.name}
          </Link>
          <time dateTime={featured.publishedAt} className="text-primary text-sm leading-5">
            {formatDate(featured.publishedAt)}
          </time>
          <span className="text-primary mt-2 text-sm leading-5">{featured.description}</span>
        </div>

        {/* Sidebar (Right) — next 3 blogs */}
        {rest.length > 0 && (
          <div className="flex w-1/2 flex-col gap-[30px]">
            {rest.slice(0, 3).map((blog) => (
              <Link
                key={blog.slug}
                href={`/blogs/detail/${blog.slug}`}
                className="flex gap-[30px] max-xl:gap-6 max-lg:gap-4"
              >
                <div className="h-[147px] w-[191px] flex-shrink-0 max-lg:h-[130px] max-lg:w-[169px]">
                  <Thumbnail src={blog.thumbnail} alt={blog.name} className="rounded-[10px]" />
                </div>
                <div className="flex flex-col gap-2">
                  <CategoryBadges categoryIds={blog.categoryIds} categories={categories} />
                  <span className="text-primary line-clamp-3 text-xl leading-[30px] font-semibold hover:underline max-xl:text-lg max-lg:text-base">
                    {blog.name}
                  </span>
                  <time dateTime={blog.publishedAt} className="text-primary text-sm leading-5">
                    {formatDate(blog.publishedAt)}
                  </time>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Grid — blogs beyond index 4 */}
      {data.length > 4 && (
        <div className="flex flex-col gap-[32px]">
          <span className="text-primary text-2xl leading-8 font-semibold">More Blogs</span>
          <div className="grid grid-cols-4 gap-8 max-lg:grid-cols-2">
            {data.slice(4).map((blog) => (
              <Link
                key={blog.slug}
                href={`/blogs/detail/${blog.slug}`}
                className="flex flex-col gap-[30px]"
              >
                <div className="h-[220px] w-full max-lg:h-[160px]">
                  <Thumbnail src={blog.thumbnail} alt={blog.name} className="rounded-[16px]" />
                </div>
                <div className="flex flex-col gap-2">
                  <CategoryBadges categoryIds={blog.categoryIds} categories={categories} />
                  <span className="text-primary line-clamp-2 text-xl leading-[30px] font-semibold max-xl:text-lg max-lg:text-base">
                    {blog.name}
                  </span>
                  <time dateTime={blog.publishedAt} className="text-primary text-sm leading-5">
                    {formatDate(blog.publishedAt)}
                  </time>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
