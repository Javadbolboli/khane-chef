import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import ChefCard from "@/components/ChefCard";
import TestimonialCard from "@/components/TestimonialCard";
import BlogCard from "@/components/BlogCard";
import { chefs, services, testimonials, blogPosts } from "@/lib/data";

export default function Home() {
  const topChefs = chefs.slice(0, 8);

  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="mb-4 inline-block rounded-full bg-brand-100 px-4 py-1.5 text-xs font-bold text-brand-700">
              بیش از ۲۰۰ شف حرفه‌ای در سراسر ایران
            </span>
            <h1 className="text-3xl font-extrabold leading-[1.3] text-ink-900 sm:text-4xl lg:text-5xl">
              شف خصوصی شما،
              <br />
              همین امشب در خانه‌تان
            </h1>
            <p className="mt-4 max-w-md text-base leading-8 text-ink-900/70">
              شف خانه شما را به بهترین شف‌های خصوصی کشور وصل می‌کند؛ برای یک شام دونفره،
              جشن تولد، مهمانی بزرگ یا رویداد شرکتی.
            </p>
          </div>
          <div className="flex items-center justify-center text-8xl lg:text-9xl">
            🍽️
          </div>
        </div>
        <div className="mx-auto max-w-4xl px-4 pb-14 sm:px-6">
          <SearchBar />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="mb-6 text-xl font-extrabold text-ink-900">خدمات ما</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/explore?service=${s.slug}`}
              className="flex flex-col items-center gap-2 rounded-2xl border border-brand-100 bg-white px-3 py-5 text-center transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-md"
            >
              <span className="text-3xl">{s.icon}</span>
              <span className="text-xs font-bold text-ink-900">{s.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="text-xl font-extrabold text-ink-900">شف‌های برتر</h2>
            <Link href="/explore" className="text-sm font-semibold text-brand-600">
              مشاهده همه ←
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topChefs.map((chef) => (
              <ChefCard key={chef.id} chef={chef} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="mb-2 text-xl font-extrabold text-ink-900">چطور کار می‌کند</h2>
        <p className="mb-8 max-w-lg text-sm text-ink-900/60">
          فقط در سه گام ساده، یک شف حرفه‌ای برای هر مناسبتی رزرو کنید.
        </p>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { icon: "🔍", title: "شف و منو را انتخاب کنید", text: "از میان ده‌ها شف و منوی متنوع، گزینه دلخواه خود را پیدا کنید." },
            { icon: "💳", title: "پرداخت امن", text: "پرداخت شما تا پایان موفقیت‌آمیز رویداد نزد شف خانه محفوظ می‌ماند." },
            { icon: "🎉", title: "لذت ببرید", text: "شف در روز و ساعت مقرر می‌آید و تجربه‌ای بی‌نظیر می‌سازد." },
          ].map((step) => (
            <div key={step.title} className="rounded-2xl border border-brand-100 bg-white p-6">
              <span className="mb-3 block text-3xl">{step.icon}</span>
              <h3 className="mb-1 font-bold text-ink-900">{step.title}</h3>
              <p className="text-sm leading-7 text-ink-900/60">{step.text}</p>
            </div>
          ))}
        </div>
        <Link
          href="/how-it-works"
          className="mt-6 inline-block text-sm font-semibold text-brand-600"
        >
          بیشتر بدانید ←
        </Link>
      </section>

      <section className="bg-brand-50 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 text-xl font-extrabold text-ink-900">نظر مشتریان ما</h2>
          <div className="grid gap-5 sm:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-xl font-extrabold text-ink-900">مجله شف خانه</h2>
          <Link href="/blog" className="text-sm font-semibold text-brand-600">
            مشاهده همه ←
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl bg-ink-900 px-6 py-10 text-center text-white sm:px-14">
          <h2 className="text-xl font-extrabold sm:text-2xl">
            شف هستید؟ به شف خانه بپیوندید
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-white/60">
            مهارت آشپزی خود را به درآمد تبدیل کنید و با هزاران مشتری در سراسر ایران در ارتباط باشید.
          </p>
          <Link
            href="/join"
            className="mt-5 inline-block rounded-full bg-brand-500 px-7 py-3 text-sm font-bold text-white hover:bg-brand-600"
          >
            ثبت‌نام به‌عنوان شف
          </Link>
        </div>
      </section>
    </div>
  );
}
