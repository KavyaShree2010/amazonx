'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Product } from '@/types';
import ProductGrid from '@/components/ProductGrid';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface HomeClientProps {
  products: Product[];
  categoryList: string[];
  initialSelected?: string;
  searchQuery?: string;
}

export default function HomeClient({
  products,
  categoryList,
  initialSelected = 'All',
  searchQuery = '',
}: HomeClientProps) {
  const [selected, setSelected] = useState(initialSelected);
  const router = useRouter();

  const filtered =
    selected === 'All'
      ? products
      : products.filter((p) => p.category === selected);

  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />

      {/* Hero Banner */}
      <section className="mx-auto mt-6 w-full max-w-7xl px-4">
        <div className="surface-card relative overflow-hidden rounded-3xl px-6 py-14 md:px-10 md:py-16">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#c45b2d]/15" />
          <div className="pointer-events-none absolute -bottom-12 left-24 h-36 w-36 rounded-full bg-[#2f5d56]/15" />
          <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#526160]">Daily Edit • Spring 2026</p>
          <h1 className="display-font mb-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Thoughtful products for people who buy with intention.
          </h1>
          <p className="max-w-2xl text-base text-[#526160] md:text-lg">
            No fake countdowns, no noisy gimmicks. Just clear pricing, verified feedback, and items worth keeping.
          </p>
          <div className="mt-7 flex flex-wrap gap-2 text-xs md:text-sm text-[#2f5d56]">
            <span className="rounded-full border border-[#cfe0dd] bg-[#eff7f5] px-3 py-1">Secure Checkout</span>
            <span className="rounded-full border border-[#eadfc8] bg-[#fff7e7] px-3 py-1">30-Day Returns</span>
            <span className="rounded-full border border-[#cfe0dd] bg-[#eff7f5] px-3 py-1">Verified Buyer Reviews</span>
            <span className="rounded-full border border-[#eadfc8] bg-[#fff7e7] px-3 py-1">Live Stock Visibility</span>
          </div>
        </div>
      </section>

      <main className="flex-grow container mx-auto px-4 py-10 max-w-7xl">
        {/* Category Filter */}
        <div className="flex gap-3 flex-wrap mb-8">
          {categoryList.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelected(cat);
                const query = new URLSearchParams();
                if (searchQuery) query.set('q', searchQuery);
                if (cat !== 'All') query.set('category', cat);
                router.push(`/?${query.toString()}`);
              }}
              className={`rounded-full border px-5 py-2 text-sm font-medium transition-all duration-200 ${
                selected === cat
                  ? 'border-[#2f5d56] bg-[#2f5d56] text-white'
                  : 'border-[#d8c8aa] bg-[#fffdf8] text-[#1f2a2a] hover:border-[#c45b2d] hover:text-[#c45b2d]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {searchQuery && (
          <p className="text-sm text-gray-600 mb-6">
            Results for "<span className="font-medium text-gray-900">{searchQuery}</span>"
          </p>
        )}

        <ProductGrid products={filtered} title="Featured Products" />

        {products.length === 0 && (
          <p className="text-center text-gray-400 py-20">
            No products found. Make sure the backend is running.
          </p>
        )}
      </main>

      <Footer />
    </div>
  );
}
