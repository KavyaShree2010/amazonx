'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function GiftCardsPage() {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto max-w-5xl space-y-6">
          <section className="rounded-3xl border border-[#d8c8aa] bg-[#fff3ec] p-8 md:p-10">
            <h1 className="display-font text-4xl md:text-5xl text-[#7a341b]">Gift Cards</h1>
            <p className="mt-3 text-[#7a341b]/80 max-w-3xl">Send digital gift cards in minutes for birthdays, team rewards, and seasonal events.</p>
          </section>
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 text-sm">
            <article className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">
              <h2 className="font-semibold">Instant Delivery</h2>
              <p className="mt-2 text-[#526160]">Schedule immediate or future email delivery with personalized notes.</p>
            </article>
            <article className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">
              <h2 className="font-semibold">Flexible Amounts</h2>
              <p className="mt-2 text-[#526160]">Choose preset or custom amounts for personal gifting and team incentives.</p>
            </article>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

