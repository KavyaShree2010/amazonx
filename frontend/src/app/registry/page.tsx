'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function RegistryPage() {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto max-w-5xl space-y-6">
          <section className="surface-card rounded-3xl p-8 md:p-10">
            <h1 className="display-font text-4xl md:text-5xl">Registry</h1>
            <p className="mt-3 text-[#526160]">Create event registries and share curated collections with family and friends.</p>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-3 text-sm">
            <article className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">Build a list by category and priority.</article>
            <article className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">Share registry links with privacy controls.</article>
            <article className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">Track purchased items and thank-you progress.</article>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

