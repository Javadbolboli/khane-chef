import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <nav className="mb-4 text-xs text-ink-900/50">
        <Link href="/blog" className="hover:text-brand-600">
          مجله خانه‌شف
        </Link>{" "}
        / <span>{post.title}</span>
      </nav>

      <div className="flex h-48 items-center justify-center rounded-3xl bg-brand-50 text-7xl">
        {post.emoji}
      </div>

      <h1 className="mt-6 text-2xl font-extrabold leading-[1.5] text-ink-900 sm:text-3xl">
        {post.title}
      </h1>
      <p className="mt-2 text-sm text-ink-900/50">{post.readTime} مطالعه</p>

      <div className="mt-6 flex flex-col gap-4">
        {post.content.map((paragraph, i) => (
          <p key={i} className="text-sm leading-8 text-ink-900/80">
            {paragraph}
          </p>
        ))}
      </div>

      <Link
        href="/explore"
        className="mt-10 inline-block rounded-full bg-brand-500 px-7 py-3 text-sm font-bold text-white hover:bg-brand-600"
      >
        همین حالا یک شف پیدا کنید
      </Link>
    </article>
  );
}
