import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Notes on Yeast · Zak King",
  description: "A science report on yeast by Zak King.",
};

export default function YeastPage() {
  return (
    <main className="min-h-screen bg-[#f8f2e5] px-6 py-16 font-serif text-[#382b20] dark:bg-[#1c1916] dark:text-[#f1e7d5] sm:py-24">
      <article className="mx-auto max-w-2xl text-lg leading-relaxed">
        <header className="mb-10 border-b border-[#cfc2ab] dark:border-[#51483e] pb-8">
          <h1 className="text-6xl tracking-tight sm:text-7xl">Notes on Yeast</h1>
          <p className="mt-4">
            Zak King
            <span className="mx-3" aria-hidden="true">·</span>
            <time dateTime="2026-12-30">December 30, 2026</time>
          </p>
        </header>
        <h2 className="text-3xl empty:hidden"></h2>
      </article>
    </main>
  );
}
