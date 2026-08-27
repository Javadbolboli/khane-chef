import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/lib/data";

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">مجله خانه‌شف</h1>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-8 text-ink-900/60">
          نکات آشپزی، داستان شف‌ها و ایده‌هایی برای بهترین مهمانی‌های شما.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
