import { notFound } from "next/navigation";
import Link from "next/link";
import { chefs, services } from "@/lib/data";
import RatingStars from "@/components/RatingStars";
import MenuBuilder from "@/components/MenuBuilder";

export function generateStaticParams() {
  return chefs.map((chef) => ({ slug: chef.slug }));
}

export default async function ChefPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chef = chefs.find((c) => c.slug === slug);
  if (!chef) notFound();

  const chefServices = services.filter((s) => chef.serviceSlugs.includes(s.slug));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <nav className="mb-4 text-xs text-ink-900/50">
        <Link href="/explore" className="hover:text-brand-600">
          جست‌وجوی شف
        </Link>{" "}
        / <span>{chef.name}</span>
      </nav>

      <div
        className={`flex h-56 items-center justify-center rounded-3xl bg-gradient-to-br ${chef.gradient} text-8xl sm:h-72`}
      >
        {chef.emoji}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">
              {chef.dishName}
            </h1>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-ink-900/60">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
              {chef.initials}
            </span>
            <span className="font-semibold text-ink-900">{chef.name}</span>
            <span>·</span>
            <span>{chef.city}</span>
            <span>·</span>
            <RatingStars rating={chef.rating} reviewCount={chef.reviewCount} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {chefServices.map((s) => (
              <span
                key={s.slug}
                className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
              >
                {s.icon} {s.label}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-8 text-ink-900/70">{chef.bio}</p>

          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-ink-900">این منو شامل چه چیزهایی است</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {chef.included.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink-900/70">
                  <span className="mt-0.5 text-brand-500">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50 p-5">
            <h3 className="mb-1 text-sm font-bold text-ink-900">🛡️ محافظت از وجه شما</h3>
            <p className="text-sm leading-7 text-ink-900/70">
              مبلغ پرداختی شما تا پایان موفقیت‌آمیز رویداد نزد خانه‌شف نگهداری می‌شود و پس از
              آن به شف پرداخت می‌شود.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-brand-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold text-ink-900">
                {chef.name} در حال حاضر پاسخگو است
              </p>
              <p className="text-sm text-ink-900/60">
                برای منوی سفارشی بر اساس نیاز خودتان، مستقیم پیام بدهید.
              </p>
            </div>
            <button className="shrink-0 rounded-full border border-brand-300 px-5 py-2.5 text-sm font-bold text-brand-700 hover:bg-brand-50">
              پیام به شف
            </button>
          </div>
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <MenuBuilder chef={chef} />
        </div>
      </div>
    </div>
  );
}
