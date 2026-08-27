const stats = [
  { value: "۲۰۰+", label: "شف فعال" },
  { value: "۱۰,۰۰۰+", label: "رویداد برگزار شده" },
  { value: "۴ شهر", label: "تهران، اصفهان، شیراز، مشهد" },
  { value: "۴.۸ ★", label: "میانگین رضایت مشتریان" },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-brand-50 py-14 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">درباره شف خانه</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-ink-900/70">
            شف خانه با یک هدف ساده شروع شد: تجربه غذایی رستورانی را به آشپزخانه هر خانه‌ای در
            ایران بیاوریم. ما بهترین شف‌های مستقل کشور را با افرادی که به‌دنبال یک تجربه
            غذایی خاص، شخصی و بدون دردسر هستند، وصل می‌کنیم.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-brand-100 bg-white p-6 text-center">
              <p className="text-2xl font-extrabold text-brand-600 num">{s.value}</p>
              <p className="mt-1 text-xs text-ink-900/60">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="mb-2 text-lg font-bold text-ink-900">ماموریت ما</h2>
            <p className="text-sm leading-8 text-ink-900/70">
              دسترسی به یک شف حرفه‌ای را برای همه، از یک شام دونفره تا یک جشن بزرگ خانوادگی
              یا رویداد شرکتی، ساده و مطمئن می‌کنیم.
            </p>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold text-ink-900">چرا شف خانه؟</h2>
            <p className="text-sm leading-8 text-ink-900/70">
              تمام شف‌های ما پیش از پیوستن به پلتفرم بررسی می‌شوند و پرداخت شما تا پایان
              موفقیت‌آمیز رویداد نزد ما محفوظ می‌ماند.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
