'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function SellPage() {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto max-w-5xl space-y-6">
          <section className="rounded-3xl border border-[#d8c8aa] bg-[#1f2a2a] p-8 text-white md:p-10">
            <h1 className="display-font text-4xl md:text-5xl">Sell on AmazonX</h1>
            <p className="mt-3 max-w-3xl text-[#c7d6d6]">Launch, manage, and optimize product listings using your admin tools.</p>
            <Link href="/admin" className="mt-6 inline-block rounded-full bg-[#c45b2d] px-6 py-3 font-medium text-white">
              Open Admin Panel
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

