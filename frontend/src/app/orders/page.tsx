'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useUser } from '@/context/UserContext';
import { ApiOrder, getOrdersByUser } from '@/lib/api';

export default function OrdersPage() {
  const { user } = useUser();
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      const result = await getOrdersByUser(user.id);
      setOrders(result ?? []);
      setLoading(false);
    };

    load();
  }, [user]);

  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Your Orders</h1>

        {!user ? (
          <div className="bg-gray-50 p-8 rounded-2xl text-center">
            <p className="mb-4 text-gray-700">Sign in to view your order history.</p>
            <Link href="/login" className="inline-block px-6 py-3 rounded-full bg-black text-white">
              Go to Login
            </Link>
          </div>
        ) : loading ? (
          <p className="text-gray-600">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="bg-gray-50 p-8 rounded-2xl text-center">
            <p className="mb-4 text-gray-700">You have no orders yet.</p>
            <Link href="/" className="inline-block px-6 py-3 rounded-full bg-black text-white">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="border border-gray-200 rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-gray-500">Order #{order.id}</p>
                    <p className="font-semibold">{order.status}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Placed on</p>
                    <p className="font-medium">{new Date(order.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-gray-600">Total</span>
                  <span className="text-lg font-bold">${order.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

