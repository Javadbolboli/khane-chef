"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ChefCard from "@/components/ChefCard";
import SearchBar from "@/components/SearchBar";
import { chefs, services, faDigits } from "@/lib/data";

function ExploreContent() {
  const [activeService, setActiveService] = useState("");
  const [activeCity, setActiveCity] = useState("");
  const [minGuests, setMinGuests] = useState("");
  const [cuisine, setCuisine] = useState("");

  useEffect(() => {
    // Reads window.location on mount only, to seed filters from a shared/linked
    // URL without causing a server/client hydration mismatch.
    const params = new URLSearchParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (params.get("service")) setActiveService(params.get("service")!);
    if (params.get("city")) setActiveCity(params.get("city")!);
    if (params.get("guests")) setMinGuests(params.get("guests")!);
  }, []);

  const allCuisines = useMemo(
    () => Array.from(new Set(chefs.flatMap((c) => c.cuisines))).sort(),
    []
  );
  const allCities = useMemo(() => Array.from(new Set(chefs.map((c) => c.city))), []);

  const filtered = chefs.filter((chef) => {
    if (activeService && !chef.serviceSlugs.includes(activeService)) return false;
    if (activeCity && chef.city !== activeCity) return false;
    if (cuisine && !chef.cuisines.includes(cuisine)) return false;
    if (minGuests && chef.minGuests > Number(minGuests)) return false;
    return true;
  });

  return (
    <div className="flex flex-col">
      <div className="border-b border-brand-100 bg-brand-50/60 py-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SearchBar compact />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveService("")}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${
              activeService === ""
                ? "border-brand-500 bg-brand-500 text-white"
                : "border-brand-200 text-ink-900"
            }`}
          >
            همه خدمات
          </button>
          {services.map((s) => (
            <button
              key={s.slug}
              onClick={() => setActiveService(s.slug)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${
                activeService === s.slug
                  ? "border-brand-500 bg-brand-500 text-white"
                  : "border-brand-200 text-ink-900"
              }`}
            >
              {s.icon} {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[220px_1fr]">
        <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <div>
            <h3 className="mb-2 text-sm font-bold text-ink-900">شهر</h3>
            <div className="flex flex-wrap gap-2 lg:flex-col">
              <button
                onClick={() => setActiveCity("")}
                className={`rounded-lg px-3 py-1.5 text-start text-sm ${
                  activeCity === "" ? "bg-brand-100 font-semibold text-brand-700" : "text-ink-900/70"
                }`}
              >
                همه شهرها
              </button>
              {allCities.map((city) => (
                <button
                  key={city}
                  onClick={() => setActiveCity(city)}
                  className={`rounded-lg px-3 py-1.5 text-start text-sm ${
                    activeCity === city
                      ? "bg-brand-100 font-semibold text-brand-700"
                      : "text-ink-900/70"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-bold text-ink-900">نوع آشپزی</h3>
            <div className="flex flex-wrap gap-2 lg:flex-col">
              <button
                onClick={() => setCuisine("")}
                className={`rounded-lg px-3 py-1.5 text-start text-sm ${
                  cuisine === "" ? "bg-brand-100 font-semibold text-brand-700" : "text-ink-900/70"
                }`}
              >
                همه
              </button>
              {allCuisines.map((c) => (
                <button
                  key={c}
                  onClick={() => setCuisine(c)}
                  className={`rounded-lg px-3 py-1.5 text-start text-sm ${
                    cuisine === c ? "bg-brand-100 font-semibold text-brand-700" : "text-ink-900/70"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-bold text-ink-900">حداقل ظرفیت مهمان</h3>
            <select
              value={minGuests}
              onChange={(e) => setMinGuests(e.target.value)}
              className="w-full rounded-lg border border-brand-200 px-3 py-2 text-sm"
            >
              <option value="">مهم نیست</option>
              <option value="2">حداقل ۲ نفر</option>
              <option value="4">حداقل ۴ نفر</option>
              <option value="6">حداقل ۶ نفر</option>
              <option value="10">حداقل ۱۰ نفر</option>
            </select>
          </div>

          <div className="rounded-2xl border border-dashed border-brand-300 bg-brand-50 p-4 text-center">
            <p className="mb-2 text-sm font-semibold text-ink-900">
              چیزی که می‌خواهید پیدا نکردید؟
            </p>
            <Link
              href="/join"
              className="inline-block rounded-full bg-brand-500 px-4 py-2 text-xs font-bold text-white"
            >
              رزرو سفارشی
            </Link>
          </div>
        </aside>

        <div>
          <p className="mb-4 text-sm text-ink-900/60">{faDigits(filtered.length)} شف پیدا شد</p>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-brand-100 bg-white p-10 text-center text-sm text-ink-900/60">
              شفی با این فیلترها پیدا نشد. فیلترها را تغییر دهید.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((chef) => (
                <ChefCard key={chef.id} chef={chef} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return <ExploreContent />;
}
