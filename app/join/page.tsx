"use client";

import { useState } from "react";

const benefits = [
  { icon: "💰", title: "درآمد بیشتر", text: "مهارت آشپزی خود را به یک منبع درآمد پایدار تبدیل کنید." },
  { icon: "📅", title: "برنامه دلخواه", text: "خودتان زمان و تعداد رزروهای هفتگی را مشخص می‌کنید." },
  { icon: "🛡️", title: "پرداخت تضمینی", text: "بعد از هر رویداد، مبلغ به‌صورت امن و سریع واریز می‌شود." },
  { icon: "📣", title: "دیده شدن بیشتر", text: "پروفایل شما در معرض دید هزاران مشتری در سراسر ایران قرار می‌گیرد." },
];

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <section className="bg-brand-50 py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">
            به جمع شف‌های خانه‌شف بپیوندید
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-ink-900/70">
            هزاران نفر به‌دنبال یک شف خصوصی برای مهمانی‌ها، رویدادهای شرکتی و شام‌های
            خانوادگی هستند. مهارت خود را به درآمد تبدیل کنید.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="rounded-2xl border border-brand-100 bg-white p-6 text-center">
              <span className="mb-3 block text-3xl">{b.icon}</span>
              <h3 className="mb-1 font-bold text-ink-900">{b.title}</h3>
              <p className="text-sm leading-7 text-ink-900/60">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl border border-brand-100 bg-white p-6 sm:p-8">
          <h2 className="mb-1 text-lg font-extrabold text-ink-900">فرم ثبت‌نام شف</h2>
          <p className="mb-6 text-sm text-ink-900/60">
            فرم زیر را تکمیل کنید، تیم ما پس از بررسی با شما تماس می‌گیرد.
          </p>

          {submitted ? (
            <div className="rounded-2xl bg-brand-50 p-6 text-center text-sm font-semibold text-brand-700">
              درخواست شما ثبت شد ✓ به‌زودی با شما تماس می‌گیریم.
            </div>
          ) : (
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-sm font-semibold text-ink-900">
                  نام و نام خانوادگی
                  <input required className="rounded-xl border border-brand-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
                </label>
                <label className="flex flex-col gap-1 text-sm font-semibold text-ink-900">
                  شهر
                  <input required className="rounded-xl border border-brand-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
                </label>
              </div>
              <label className="flex flex-col gap-1 text-sm font-semibold text-ink-900">
                شماره موبایل
                <input required dir="ltr" className="rounded-xl border border-brand-200 px-3 py-2.5 text-end text-sm outline-none focus:border-brand-500" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-semibold text-ink-900">
                تخصص آشپزی
                <input placeholder="مثلاً غذاهای ایرانی، فرانسوی، شیرینی‌پزی" className="rounded-xl border border-brand-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-semibold text-ink-900">
                کمی درباره تجربه‌تان بگویید
                <textarea rows={4} className="rounded-xl border border-brand-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
              </label>
              <button
                type="submit"
                className="mt-2 rounded-full bg-brand-500 py-3 text-sm font-bold text-white hover:bg-brand-600"
              >
                ارسال درخواست
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
