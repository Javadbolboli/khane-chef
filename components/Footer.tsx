import Link from "next/link";
import NewsletterForm from "./NewsletterForm";

const columns = [
  {
    title: "خانه‌شف",
    links: [
      { href: "/about", label: "درباره ما" },
      { href: "/how-it-works", label: "چطور کار می‌کند" },
      { href: "/faq", label: "سوالات متداول" },
      { href: "/privacy", label: "حریم خصوصی" },
      { href: "/terms", label: "قوانین و مقررات" },
    ],
  },
  {
    title: "خانه‌شف در",
    links: [
      { href: "/explore?city=تهران", label: "تهران" },
      { href: "/explore?city=اصفهان", label: "اصفهان" },
      { href: "/explore?city=شیراز", label: "شیراز" },
      { href: "/explore?city=مشهد", label: "مشهد" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-white/90">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <h3 className="mb-3 text-lg font-bold text-white">
              عضو خبرنامه خانه‌شف شوید
            </h3>
            <p className="mb-4 text-sm text-white/60">
              از منوهای جدید، تخفیف‌ها و پیشنهادهای ویژه شف‌ها باخبر شوید.
            </p>
            <NewsletterForm />
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-semibold text-white">{col.title}</h4>
              <ul className="flex flex-col gap-2 text-sm text-white/60">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-3 text-sm font-semibold text-white">تماس با ما</h4>
            <ul className="flex flex-col gap-2 text-sm text-white/60">
              <li dir="ltr" className="text-right">
                ۰۲۱-۹۱۰۰۰۰۰۰
              </li>
              <li>team@khane-chef.ir</li>
              <li>تهران، ایران</li>
            </ul>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/70">
              🔒 پرداخت شما امن است
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-white/50 sm:flex-row">
          <p>تمامی حقوق محفوظ است © خانه‌شف ۱۴۰۴</p>
          <p>این یک نمونه طراحی الهام‌گرفته از iKooK است و وابسته به آن نیست.</p>
        </div>
      </div>
    </footer>
  );
}
