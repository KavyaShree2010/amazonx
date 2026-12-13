'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface CorporatePageProps {
  eyebrow: string;
  title: string;
  intro: string;
  highlights: string[];
  timeline: { label: string; detail: string }[];
}

export default function CorporatePage({
  eyebrow,
  title,
  intro,
  highlights,
  timeline,
}: CorporatePageProps) {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto max-w-6xl space-y-8">
          <section className="surface-card rounded-3xl p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#526160]">{eyebrow}</p>
            <h1 className="display-font mt-3 text-4xl md:text-5xl leading-tight">{title}</h1>
            <p className="mt-4 max-w-3xl text-[#526160] text-lg">{intro}</p>
            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
              {highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-[#eadfc8] bg-[#fff7e7] px-4 py-3 text-sm font-medium">
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {timeline.map((item) => (
              <article key={item.label} className="surface-card rounded-2xl p-5">
                <p className="text-sm font-semibold text-[#2f5d56]">{item.label}</p>
                <p className="mt-2 text-[#526160]">{item.detail}</p>
              </article>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
