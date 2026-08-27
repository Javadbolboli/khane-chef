import { Testimonial } from "@/lib/data";

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
      <div className="mb-4 text-2xl text-brand-300">”</div>
      <blockquote className="text-sm leading-7 text-ink-900/80">
        {testimonial.quote}
      </blockquote>
      <figcaption className="mt-4 text-sm font-bold text-ink-900">
        {testimonial.name}
        <span className="block text-xs font-normal text-ink-900/50">
          {testimonial.city}
        </span>
      </figcaption>
    </figure>
  );
}
