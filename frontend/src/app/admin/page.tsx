'use client';

import { FormEvent, useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  ApiOrder,
  ApiProduct,
  createProduct,
  deleteProductApi,
  getAllOrders,
  searchProducts,
  updatePriceApi,
  updateStockApi,
  toProduct,
} from '@/lib/api';

const emptyForm = {
  name: '',
  description: '',
  price: 0,
  stock: 0,
  category: '',
  imageUrl: '',
};

export default function AdminPage() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [form, setForm] = useState(emptyForm);

  const load = async () => {
    const p = await searchProducts();
    const o = await getAllOrders();
    setProducts(p ?? []);
    setOrders(o ?? []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    await createProduct(form);
    setForm(emptyForm);
    await load();
  };

  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl space-y-10">
        <h1 className="text-3xl font-bold">Admin Panel</h1>

        <section className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4">Add Product</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required className="border rounded-xl px-3 py-2" placeholder="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            <input required className="border rounded-xl px-3 py-2" placeholder="Category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} />
            <input required type="number" step="0.01" className="border rounded-xl px-3 py-2" placeholder="Price" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} />
            <input required type="number" className="border rounded-xl px-3 py-2" placeholder="Stock" value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: Number(e.target.value) }))} />
            <input required className="border rounded-xl px-3 py-2 md:col-span-2" placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))} />
            <textarea required className="border rounded-xl px-3 py-2 md:col-span-2" rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            <button type="submit" className="px-6 py-2.5 rounded-full bg-black text-white w-fit">Create Product</button>
          </form>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Manage Products</h2>
          <div className="space-y-3">
            {products.map((p) => (
              <div key={p.id} className="border border-gray-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-gray-600">${p.price.toFixed(2)} | stock: {p.stock} | {toProduct(p).category}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updatePriceApi(String(p.id), Math.max(0, p.price - 1)).then(load)} className="px-3 py-1.5 rounded-full border text-sm">- $1</button>
                  <button onClick={() => updatePriceApi(String(p.id), p.price + 1).then(load)} className="px-3 py-1.5 rounded-full border text-sm">+ $1</button>
                  <button onClick={() => updateStockApi(String(p.id), Math.max(0, p.stock - 1)).then(load)} className="px-3 py-1.5 rounded-full border text-sm">- stock</button>
                  <button onClick={() => updateStockApi(String(p.id), p.stock + 1).then(load)} className="px-3 py-1.5 rounded-full border text-sm">+ stock</button>
                  <button onClick={() => deleteProductApi(String(p.id)).then(load)} className="px-3 py-1.5 rounded-full border border-red-300 text-red-600 text-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">All Orders</h2>
          <div className="space-y-3">
            {orders.map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-2xl p-4 flex justify-between">
                <div>
                  <p className="font-medium">Order #{order.id}</p>
                  <p className="text-sm text-gray-600">User: {order.userId} | {order.status}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${order.totalPrice.toFixed(2)}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

