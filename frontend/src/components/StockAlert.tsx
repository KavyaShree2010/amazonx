'use client';

import React from 'react';

interface StockAlertProps {
  stock: number;
}

const StockAlert: React.FC<StockAlertProps> = ({ stock }) => {
  if (stock >= 5) return null;

  return (
    <div className="text-red-600 font-medium text-sm flex items-center gap-1.5">
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      Only {stock} {stock === 1 ? 'item' : 'items'} left in stock
    </div>
  );
};

export default StockAlert;