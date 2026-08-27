import Link from "next/link";
import { faDigits } from "@/lib/data";

const steps = [
  {
    icon: "📝",
    title: "ثبت‌نام",
    text: "همین امروز ثبت‌نام کنید و به دنیایی از منوهای متنوع که توسط شف‌های حرفه‌ای طراحی شده‌اند دسترسی پیدا کنید.",
  },
  {
    icon: "👨‍🍳",
    title: "انتخاب شف و منو",
    text: "رزرو کردن ساده است؛ کافی است منویی که دوست دارید را انتخاب کنید. اگر منوی دلخواهتان را پیدا نکردید، از گزینه رزرو سفارشی استفاده کنید.",
  },
  {
    icon: "💳",
    title: "پرداخت امن",
    text: "از پرداخت آنلاین سریع، ساده و امن لذت ببرید. مبلغ شما تا پایان رویداد نزد شف خانه محفوظ می‌ماند.",
  },
  {
    icon: "📅",
    title: "روز رویداد",
    text: "شف‌های ما بقیه کار را انجام می‌دهند و تجربه رستورانی را مستقیم به آشپزخانه شما می‌آورند.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6">
      <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">چطور کار می‌کند</h1>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-ink-900/70">
        پلتفرم ما شما را به بهترین شف‌ها وصل می‌کند که تخصص و منوهای خوشمزه خود را مستقیم
        درِ خانه شما می‌آورند. کافی است در فهرست گسترده منوها بگردید، منوی موردعلاقه‌تان را
        انتخاب کنید و شف را برای روز و ساعت دلخواه رزرو کنید.
      </p>

      <div className="mt-12 grid gap-6 text-start sm:grid-cols-2">
        {steps.map((step, i) => (
          <div key={step.title} className="relative rounded-2xl border border-brand-100 bg-white p-6">
            <span className="absolute -top-3 end-6 grid h-7 w-7 place-items-center rounded-full bg-brand-500 text-xs font-bold text-white num">
              {faDigits(i + 1)}
            </span>
            <span className="mb-3 block text-3xl">{step.icon}</span>
            <h3 className="mb-2 font-bold text-ink-900">{step.title}</h3>
            <p className="text-sm leading-7 text-ink-900/60">{step.text}</p>
          </div>
        ))}
      </div>

      <Link
        href="/explore"
        className="mt-10 inline-block rounded-full bg-brand-500 px-8 py-3 text-sm font-bold text-white hover:bg-brand-600"
      >
        همین حالا یک شف پیدا کنید
      </Link>
    </div>
  );
}
