"use client";

import Link from "next/link";
import { Chef, formatToman } from "@/lib/data";
import RatingStars from "./RatingStars";

export default function ChefCard({ chef }: { chef: Chef }) {
  return (
    <Link
      href={`/chefs/${chef.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div
        className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${chef.gradient} text-6xl`}
      >
        {chef.emoji}
        <button
          type="button"
          onClick={(e) => e.preventDefault()}
          aria-label="ذخیره شف"
          className="absolute end-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink-900 shadow"
        >
          ♡
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-medium text-brand-600">{chef.cuisines.join("، ")}</p>
        <h3 className="text-base font-bold text-ink-900">{chef.dishName}</h3>
        <div className="flex items-center gap-2 text-sm text-ink-900/60">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-100 text-[10px] font-bold text-brand-700">
            {chef.initials}
          </span>
          <span>{chef.name}</span>
          <span>·</span>
          <span>{chef.city}</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <RatingStars rating={chef.rating} />
          <p className="text-sm font-bold text-ink-900">
            <span className="num">{formatToman(chef.pricePerPerson)}</span>
            <span className="text-xs font-normal text-ink-900/50"> تومان / نفر</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
