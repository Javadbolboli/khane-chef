import Link from "next/link";
import { BlogPost } from "@/lib/data";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex h-32 items-center justify-center bg-brand-50 text-5xl">
        {post.emoji}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="line-clamp-2 text-base font-bold text-ink-900 group-hover:text-brand-600">
          {post.title}
        </h3>
        <p className="line-clamp-2 text-sm text-ink-900/60">{post.excerpt}</p>
        <div className="mt-auto flex items-center gap-2 pt-3 text-xs text-ink-900/50">
          <span>{post.readTime} مطالعه</span>
        </div>
      </div>
    </Link>
  );
}
