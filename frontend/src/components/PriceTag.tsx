'use client';

import React from 'react';

interface PriceTagProps {
  price: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const PriceTag: React.FC<PriceTagProps> = ({ price, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-4xl',
  };

  const [dollars, cents] = price.toFixed(2).split('.');

  return (
    <div className={`font-bold text-gray-900 flex items-start ${sizeClasses[size]}`}>
      <span className="text-[0.65em] mt-[0.25em] font-medium">$</span>
      <span>{dollars}</span>
      <span className="text-[0.65em] mt-[0.25em] font-medium">{cents}</span>
    </div>
  );
};

export default PriceTag;