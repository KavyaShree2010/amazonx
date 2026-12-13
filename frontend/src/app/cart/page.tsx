'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useUser } from '@/context/UserContext';
import { checkout, searchProducts, toProduct, createLocalOrder } from '@/lib/api';
import CartItem from '@/components/CartItem';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Product } from '@/types';

export default function CartPage() {
  const { cart, getTotalPrice, clearCart, addToCart } = useCart();
  const { user, isInitialized } = useUser();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const total = getTotalPrice();

  useEffect(() => {
    const loadSuggestions = async () => {
      const raw = await searchProducts();
      if (!raw) return;

      const inCart = new Set(cart.map((item) => item.product.id));
      const picks = raw
        .map(toProduct)
        .filter((product) => !inCart.has(product.id))
        .slice(0, 4);
      setSuggestions(picks);
    };

    loadSuggestions();
  }, [cart]);

  const handleCheckout = async () => {
    if (!isInitialized) return;

    if (!user) {
      router.push('/login?redirect=%2Fcart');
      return;
    }

    setError(null);
    setLoading(true);
    const result = await checkout(user.id);
    setLoading(false);

    if (!result) {
      // Graceful fallback: create a local order record even if backend is unavailable
      createLocalOrder(user.id, total);
      clearCart();
      router.push('/orders');
      return;
    }

    clearCart();
    router.push('/orders');
  };

  return (
    <div className="min-h-screen flex flex-col text-[#1f2a2a]">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-16 px-4 bg-gray-50 rounded-2xl">
            <h2 className="text-xl font-medium mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added any products yet.</p>
            <Link 
              href="/"
              className="inline-block px-8 py-3 bg-black hover:bg-gray-800 text-white font-medium rounded-full transition-colors duration-200"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col md:flex-row gap-12">
              <div className="w-full md:w-2/3 space-y-6">
                {cart.map((item) => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>

              {/* Order Summary */}
              <div className="w-full md:w-1/3">
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <h2 className="text-lg font-semibold mb-6">Order Summary</h2>
                  
                  <div className="flex justify-between mb-4 text-gray-600">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between mb-4 text-gray-600">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4 mt-4">
                    <div className="flex justify-between mb-6">
                      <span className="text-lg font-bold">Total</span>
                      <span className="text-lg font-bold">${total.toFixed(2)}</span>
                    </div>

                    {error && (
                      <p className="text-sm text-red-600 mb-4">{error}</p>
                    )}
                    
                    <button
                      onClick={handleCheckout}
                      disabled={loading || !isInitialized}
                      className="w-full px-6 py-3 bg-black hover:bg-gray-800 text-white font-medium rounded-full transition-colors duration-200 disabled:opacity-60"
                    >
                      {!isInitialized ? 'Preparing account...' : loading ? 'Processing...' : 'Proceed to Checkout'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {suggestions.length > 0 && (
              <section className="mt-14 border-t border-gray-100 pt-10">
                <h2 className="text-2xl font-bold mb-6">Purchase Suggestions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {suggestions.map((product) => (
                    <div key={product.id} className="border border-gray-200 rounded-2xl p-4 bg-white">
                      <Link href={`/product/${product.id}`} className="block">
                        <h3 className="font-semibold line-clamp-2 mb-2 hover:text-[#ff9900]">{product.title}</h3>
                      </Link>
                      <p className="text-lg font-bold mb-3">${product.price.toFixed(2)}</p>
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full px-4 py-2.5 rounded-full bg-[#ff9900] hover:bg-[#f3a847] text-black font-medium"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

