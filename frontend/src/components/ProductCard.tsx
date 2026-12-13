'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import RatingStars from './RatingStars';
import PriceTag from './PriceTag';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link href={`/product/${product.id}`} className="group block h-full">
      <div className="surface-card relative flex h-full flex-col overflow-hidden rounded-3xl p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#c45b2d]">
        
        {/* Badge */}
        {product.stock < 5 && (
          <div className="absolute left-4 top-4 z-10 rounded-full bg-[#8f2d2d] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
            Low Stock
          </div>
        )}

        {/* Image */}
        <div className="relative mb-5 aspect-square w-full self-center overflow-hidden rounded-2xl border border-[#eadfc8] bg-[#f8f3e8]">
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority
            className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = '/products/electronics.svg';
            }}
          />
        </div>
        
        {/* Content */}
        <div className="flex flex-col flex-grow">
          <h3 className="display-font mb-2 line-clamp-2 text-xl font-medium leading-snug text-[#1f2a2a] transition-colors group-hover:text-[#c45b2d]">
            {product.title}
          </h3>
          
          <div className="mb-4 flex items-center gap-2">
            <RatingStars rating={product.rating} size="sm" />
            <span className="text-xs font-medium text-[#2f5d56] transition-colors group-hover:text-[#1f2a2a]">
              {product.reviewCount.toLocaleString()} reviews
            </span>
          </div>
          
          <div className="mt-auto flex items-center justify-between border-t border-[#efe5d3] pt-4">
            <PriceTag price={product.price} size="lg" />
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8c8aa] bg-[#fff] transition-colors group-hover:border-[#c45b2d] group-hover:bg-[#fff3ec]">
              <svg 
                className="h-4 w-4 text-[#526160] transition-colors group-hover:text-[#c45b2d]" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;