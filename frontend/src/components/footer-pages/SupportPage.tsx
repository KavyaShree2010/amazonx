'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

interface SupportPageProps {
  title: string;
  description: string;
  faqs: { q: string; a: string }[];
}

export default function SupportPage({ title, description, faqs }: SupportPageProps) {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto max-w-5xl space-y-6">
          <section className="surface-card rounded-3xl p-8 md:p-10">
            <h1 className="display-font text-4xl md:text-5xl">{title}</h1>
            <p className="mt-4 text-[#526160] max-w-3xl">{description}</p>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {faqs.map((item) => (
              <article key={item.q} className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">
                <h2 className="font-semibold text-lg">{item.q}</h2>
                <p className="mt-2 text-sm text-[#526160]">{item.a}</p>
              </article>
            ))}
          </section>

          <section className="rounded-2xl border border-[#d8c8aa] bg-[#f5f1e8] p-6 flex flex-wrap gap-3">
            <Link href="/orders" className="rounded-full bg-[#1f2a2a] px-5 py-2 text-sm font-medium text-white">Track Orders</Link>
            <Link href="/customer-service" className="rounded-full border border-[#c45b2d] px-5 py-2 text-sm font-medium text-[#c45b2d]">Contact Support</Link>
            <Link href="/help" className="rounded-full border border-[#2f5d56] px-5 py-2 text-sm font-medium text-[#2f5d56]">Help Center</Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
