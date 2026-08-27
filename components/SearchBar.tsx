"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const cities = ["تهران", "اصفهان", "شیراز", "مشهد", "رشت"];

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (date) params.set("date", date);
    if (guests) params.set("guests", guests);
    router.push(`/explore${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`grid w-full grid-cols-1 gap-2 rounded-2xl bg-white p-2 shadow-lg shadow-brand-900/5 sm:grid-cols-[1.2fr_1fr_1fr_auto] ${
        compact ? "sm:p-1.5" : "sm:p-2"
      }`}
    >
      <label className="flex flex-col gap-0.5 rounded-xl px-3 py-2 hover:bg-brand-50">
        <span className="text-[11px] font-semibold text-ink-900/50">محل رویداد</span>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-transparent text-sm font-medium text-ink-900 outline-none"
        >
          <option value="">کدام شهر؟</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-0.5 rounded-xl px-3 py-2 hover:bg-brand-50">
        <span className="text-[11px] font-semibold text-ink-900/50">تاریخ</span>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-transparent text-sm font-medium text-ink-900 outline-none"
        />
      </label>

      <label className="flex flex-col gap-0.5 rounded-xl px-3 py-2 hover:bg-brand-50">
        <span className="text-[11px] font-semibold text-ink-900/50">تعداد مهمان</span>
        <input
          type="number"
          min={1}
          placeholder="مثلاً ۶ نفر"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="bg-transparent text-sm font-medium text-ink-900 outline-none placeholder-ink-900/30"
        />
      </label>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-sm font-bold text-white hover:bg-brand-600 sm:px-8"
      >
        جست‌وجوی شف
      </button>
    </form>
  );
}
