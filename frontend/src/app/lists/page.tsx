'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ListsPage() {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto max-w-5xl space-y-6">
          <section className="surface-card rounded-3xl p-8 md:p-10">
            <h1 className="display-font text-4xl md:text-5xl">Your Lists</h1>
            <p className="mt-3 text-[#526160]">Organize products into personal collections for planning, gifting, and repeat purchases.</p>
          </section>
          <section className="grid grid-cols-1 gap-4 md:grid-cols-3 text-sm text-[#526160]">
            <div className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">Household restock list</div>
            <div className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">Workspace upgrade ideas</div>
            <div className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">Gift planning collection</div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

