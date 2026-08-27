"use client";

import { useMemo, useState } from "react";
import { Chef, formatToman, faDigits } from "@/lib/data";

export default function MenuBuilder({ chef }: { chef: Chef }) {
  const [guests, setGuests] = useState(chef.minGuests);
  const [selections, setSelections] = useState<Record<number, string>>({});

  const totalCourses = chef.courses.length;
  const selectedCount = Object.keys(selections).length;

  const extraPerPerson = useMemo(() => {
    return chef.courses.reduce((sum, course, i) => {
      const chosen = selections[i];
      const option = course.options.find((o) => o.name === chosen);
      return sum + (option?.extraCost ?? 0);
    }, 0);
  }, [selections, chef.courses]);

  const pricePerPerson = chef.pricePerPerson + extraPerPerson;
  const total = pricePerPerson * guests;
  const complete = selectedCount === totalCourses;

  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-5">
      <div className="mb-4 flex items-baseline justify-between">
        <p className="text-lg font-extrabold text-ink-900">
          <span className="num">{formatToman(pricePerPerson)}</span>
          <span className="text-sm font-normal text-ink-900/50"> تومان / نفر</span>
        </p>
        <p className="text-xs text-ink-900/50">
          {faDigits(selectedCount)} از {faDigits(totalCourses)} بخش انتخاب شد
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {chef.courses.map((course, i) => (
          <fieldset key={course.title}>
            <legend className="mb-2 text-sm font-bold text-ink-900">{course.title}</legend>
            <div className="flex flex-col gap-2">
              {course.options.map((option) => (
                <label
                  key={option.name}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-sm transition ${
                    selections[i] === option.name
                      ? "border-brand-400 bg-brand-50"
                      : "border-ink-900/10 hover:border-brand-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`course-${i}`}
                      checked={selections[i] === option.name}
                      onChange={() =>
                        setSelections((prev) => ({ ...prev, [i]: option.name }))
                      }
                      className="accent-[var(--color-brand-500)]"
                    />
                    {option.name}
                  </span>
                  {option.extraCost ? (
                    <span className="text-xs text-ink-900/50 num">
                      + {formatToman(option.extraCost)} تومان
                    </span>
                  ) : null}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-brand-100 pt-4">
        <span className="text-sm font-semibold text-ink-900">تعداد مهمانان</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setGuests((g) => Math.max(chef.minGuests, g - 1))}
            className="grid h-8 w-8 place-items-center rounded-full border border-brand-200 text-ink-900"
          >
            −
          </button>
          <span className="w-6 text-center text-sm font-bold num">{faDigits(guests)}</span>
          <button
            type="button"
            onClick={() => setGuests((g) => g + 1)}
            className="grid h-8 w-8 place-items-center rounded-full border border-brand-200 text-ink-900"
          >
            +
          </button>
        </div>
      </div>
      <p className="mt-1 text-xs text-ink-900/40">حداقل {faDigits(chef.minGuests)} نفر برای این شف</p>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3">
        <span className="text-sm font-semibold text-ink-900">جمع کل</span>
        <span className="text-base font-extrabold text-brand-700 num">
          {formatToman(total)} تومان
        </span>
      </div>

      <button
        type="button"
        disabled={!complete}
        className="mt-4 w-full rounded-full bg-brand-500 py-3 text-sm font-bold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-ink-900/15 disabled:text-ink-900/40"
      >
        {complete ? "افزودن به سبد رزرو" : "منو را کامل کنید"}
      </button>
      <button
        type="button"
        className="mt-2 w-full rounded-full border border-brand-200 py-3 text-sm font-bold text-ink-900 hover:bg-brand-50"
      >
        پیام به {chef.name}
      </button>
    </div>
  );
}
