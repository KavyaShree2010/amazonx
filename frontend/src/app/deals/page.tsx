import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductGrid from '@/components/ProductGrid';
import { mockProducts } from '@/lib/mockData';
import { getProducts, toProduct } from '@/lib/api';

export default async function DealsPage() {
  const raw = await getProducts();
  const baseProducts = raw ? raw.map(toProduct) : mockProducts;
  const deals = baseProducts.slice().sort((a, b) => a.price - b.price);

  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow px-4 py-10">
        <section className="mx-auto max-w-6xl rounded-3xl border border-[#d8c8aa] bg-[#1f2a2a] p-8 text-white md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#c7d6d6]">Limited-Time Curation</p>
          <h1 className="display-font mt-2 text-4xl md:text-5xl">Today's Deals</h1>
          <p className="mt-3 max-w-3xl text-[#c7d6d6]">Price-led selections updated daily with clear value and stock visibility.</p>
        </section>
        <div className="mx-auto mt-8 max-w-6xl">
        <ProductGrid products={deals} title="Top Deals" />
        </div>
      </main>
      <Footer />
    </div>
  );
}

