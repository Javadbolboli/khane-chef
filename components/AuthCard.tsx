"use client";

import Link from "next/link";
import { useState } from "react";

export default function AuthCard({
  mode,
}: {
  mode: "login" | "register";
}) {
  const [role, setRole] = useState<"client" | "chef">("client");

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-brand-100 bg-white p-6 sm:p-8">
        <div className="mb-6 text-center">
          <span className="grid mx-auto h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-2xl text-white">
            🍲
          </span>
          <h1 className="mt-3 text-xl font-extrabold text-ink-900">
            {mode === "login" ? "ورود به خانه‌شف" : "ساخت حساب کاربری"}
          </h1>
          <p className="mt-1 text-sm text-ink-900/60">
            {mode === "login"
              ? "خوش برگشتید! برای رزرو شف وارد شوید."
              : "چند ثانیه تا لذت بردن از یک تجربه غذایی خاص فاصله دارید."}
          </p>
        </div>

        <div className="mb-5 flex rounded-full bg-brand-50 p-1 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setRole("client")}
            className={`flex-1 rounded-full py-2 ${
              role === "client" ? "bg-white text-brand-700 shadow" : "text-ink-900/50"
            }`}
          >
            من مشتری هستم
          </button>
          <button
            type="button"
            onClick={() => setRole("chef")}
            className={`flex-1 rounded-full py-2 ${
              role === "chef" ? "bg-white text-brand-700 shadow" : "text-ink-900/50"
            }`}
          >
            من شف هستم
          </button>
        </div>

        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          {mode === "register" && (
            <label className="flex flex-col gap-1 text-sm font-semibold text-ink-900">
              نام و نام خانوادگی
              <input required className="rounded-xl border border-brand-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
            </label>
          )}
          <label className="flex flex-col gap-1 text-sm font-semibold text-ink-900">
            شماره موبایل یا ایمیل
            <input required dir="ltr" className="rounded-xl border border-brand-200 px-3 py-2.5 text-end text-sm outline-none focus:border-brand-500" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-semibold text-ink-900">
            رمز عبور
            <input required type="password" className="rounded-xl border border-brand-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500" />
          </label>
          <button
            type="submit"
            className="mt-2 rounded-full bg-brand-500 py-3 text-sm font-bold text-white hover:bg-brand-600"
          >
            {mode === "login" ? "ورود" : `ثبت‌نام به‌عنوان ${role === "chef" ? "شف" : "مشتری"}`}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-ink-900/60">
          {mode === "login" ? (
            <>
              حساب کاربری ندارید؟{" "}
              <Link href="/register" className="font-semibold text-brand-600">
                ثبت‌نام کنید
              </Link>
            </>
          ) : (
            <>
              قبلاً ثبت‌نام کرده‌اید؟{" "}
              <Link href="/login" className="font-semibold text-brand-600">
                وارد شوید
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
