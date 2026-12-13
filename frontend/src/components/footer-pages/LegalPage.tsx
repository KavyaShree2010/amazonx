'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface LegalPageProps {
  title: string;
  summary: string;
  sections: { heading: string; text: string }[];
  updatedOn: string;
}

export default function LegalPage({ title, summary, sections, updatedOn }: LegalPageProps) {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="surface-card rounded-2xl p-5 h-fit lg:sticky lg:top-24">
            <p className="text-xs uppercase tracking-[0.2em] text-[#526160]">Policy</p>
            <h1 className="display-font mt-2 text-3xl leading-tight">{title}</h1>
            <p className="mt-3 text-sm text-[#526160]">{summary}</p>
            <p className="mt-6 text-xs text-[#526160]">Last updated: {updatedOn}</p>
          </aside>

          <section className="space-y-4">
            {sections.map((section) => (
              <article key={section.heading} className="surface-card rounded-2xl p-6">
                <h2 className="display-font text-2xl">{section.heading}</h2>
                <p className="mt-3 text-[#526160] leading-relaxed">{section.text}</p>
              </article>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
