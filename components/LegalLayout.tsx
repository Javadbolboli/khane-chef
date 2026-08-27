export default function LegalLayout({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; text: string }[];
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-ink-900">{title}</h1>
      <p className="mt-2 text-sm text-ink-900/50">آخرین به‌روزرسانی: {updated}</p>

      <div className="mt-8 flex flex-col gap-8">
        {sections.map((s) => (
          <div key={s.heading}>
            <h2 className="mb-2 text-base font-bold text-ink-900">{s.heading}</h2>
            <p className="text-sm leading-8 text-ink-900/70">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
