'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function CustomerServicePage() {
  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <div className="mx-auto max-w-5xl space-y-6">
          <section className="surface-card rounded-3xl p-8 md:p-10">
            <h1 className="display-font text-4xl md:text-5xl">Customer Service</h1>
            <p className="mt-3 text-[#526160] max-w-3xl">Resolve order, account, and delivery issues quickly with guided support paths.</p>
          </section>

          <section className="grid grid-cols-1 gap-4 md:grid-cols-3 text-sm">
            <article className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">
              <h2 className="font-semibold">Order Problems</h2>
              <p className="mt-2 text-[#526160]">Track package status, request return labels, or report delayed deliveries.</p>
            </article>
            <article className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">
              <h2 className="font-semibold">Account Help</h2>
              <p className="mt-2 text-[#526160]">Reset credentials, update security settings, and manage saved addresses.</p>
            </article>
            <article className="rounded-2xl border border-[#eadfc8] bg-[#fffdf8] p-5">
              <h2 className="font-semibold">Payment Support</h2>
              <p className="mt-2 text-[#526160]">Review charges, update methods, and check refund timelines.</p>
            </article>
          </section>

          <section className="rounded-2xl border border-[#cfe0dd] bg-[#eff7f5] p-5 text-sm text-[#2f5d56]">
            Email support: support@amazonx.local | Typical response time: within 24 hours.
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

