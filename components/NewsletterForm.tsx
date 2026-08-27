"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <input
        type="text"
        required
        placeholder="نام شما"
        className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/60 outline-none focus:border-white/50 sm:w-40"
      />
      <input
        type="email"
        required
        placeholder="ایمیل خود را وارد کنید"
        className="w-full flex-1 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/60 outline-none focus:border-white/50"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-400"
      >
        {submitted ? "عضو شدید ✓" : "عضویت در خبرنامه"}
      </button>
    </form>
  );
}
