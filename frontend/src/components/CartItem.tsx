'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { CartItem as CartItemType } from '@/types';
import PriceTag from './PriceTag';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-6 py-6 border-b border-gray-100 last:border-0 relative">
      {/* Image */}
      <div className="w-32 h-32 flex-shrink-0 bg-gray-50 rounded-xl flex items-center justify-center p-2">
        <div className="relative w-full h-full mix-blend-multiply">
          <Image
            src={item.product.image}
            alt={item.product.title}
            fill
            priority
            className="object-contain"
            onError={(e) => {
              e.currentTarget.src = '/products/electronics.svg';
            }}
          />
        </div>
      </div>

      {/* Details */}
      <div className="flex-grow flex flex-col justify-between">
        <div className="flex justify-between items-start pr-12">
          <div>
            <Link href={`/product/${item.product.id}`} className="block">
              <h3 className="text-lg font-semibold text-gray-900 leading-tight hover:text-[#ff9900] transition-colors line-clamp-2 mb-1">
                {item.product.title}
              </h3>
            </Link>
            <p className="text-sm text-green-600 font-medium mt-1">In Stock</p>
          </div>
          <div className="text-right">
            <PriceTag price={item.product.price} size="lg" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6 mt-4">
          <div className="flex items-center bg-gray-50 rounded-full border border-gray-200">
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-black hover:bg-gray-100 rounded-l-full transition-colors"
              aria-label="Decrease quantity"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
              </svg>
            </button>
            <span className="w-10 text-center font-semibold text-sm text-gray-900 border-x border-gray-200 h-full flex items-center justify-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-black hover:bg-gray-100 rounded-r-full transition-colors"
              aria-label="Increase quantity"
              disabled={item.quantity >= item.product.stock}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>

          <button
            onClick={() => removeFromCart(item.product.id)}
            className="text-sm font-medium text-gray-400 hover:text-red-500 transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;