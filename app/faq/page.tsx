import FaqAccordion from "@/components/FaqAccordion";
import { faqs } from "@/lib/data";

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-ink-900 sm:text-4xl">سوالات متداول</h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-8 text-ink-900/60">
          پاسخ سوالات رایج درباره رزرو، پرداخت و همکاری با شف خانه.
        </p>
      </div>
      <FaqAccordion items={faqs} />
    </div>
  );
}
