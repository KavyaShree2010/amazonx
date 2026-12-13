'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface CommercePageProps {
  title: string;
  subtitle: string;
  steps: { title: string; body: string }[];
  perks: string[];
}

export default function CommercePage({ title, subtitle, steps, perks }: CommercePageProps) {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <section className="rounded-3xl border border-[#d8c8aa] bg-[#1f2a2a] p-8 text-white md:p-10">
            <h1 className="display-font text-4xl md:text-5xl">{title}</h1>
            <p className="mt-3 text-[#c7d6d6] max-w-3xl">{subtitle}</p>
          </section>

          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map((step, idx) => (
              <article key={step.title} className="surface-card rounded-2xl p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-[#526160]">Step {idx + 1}</p>
                <h2 className="display-font mt-2 text-2xl">{step.title}</h2>
                <p className="mt-2 text-[#526160]">{step.body}</p>
              </article>
            ))}
          </section>

          <section className="mt-8 rounded-2xl border border-[#cfe0dd] bg-[#eff7f5] p-6">
            <h3 className="font-semibold text-lg">Why people choose this</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2 text-[#2f5d56] text-sm">
              {perks.map((perk) => (
                <li key={perk}>• {perk}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
