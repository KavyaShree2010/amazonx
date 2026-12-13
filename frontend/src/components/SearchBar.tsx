'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (category !== 'All') params.set('category', category);
    router.push(`/?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex-grow max-w-2xl mx-6 hidden md:flex">
      <div className="relative flex w-full overflow-hidden rounded-xl border border-[#d8c8aa] bg-[#fffdf8] shadow-sm">
        {/* Department select - mocked */}
        <div className="z-10 hidden flex-shrink-0 items-center lg:flex">
          <select 
            className="h-full cursor-pointer appearance-none border-r border-[#eadfc8] bg-[#f5f1e8] px-3 pl-4 pr-8 text-sm font-medium text-[#1f2a2a] focus:outline-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Electronics">Electronics</option>
            <option value="Home">Home</option>
            <option value="Kitchen">Kitchen</option>
          </select>
          <div className="pointer-events-none absolute right-[calc(100%-4.5rem)]">
            <svg className="h-4 w-4 text-[#7d887f]" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search AmazonX"
          className="z-0 block w-full border-0 bg-transparent py-2.5 pl-4 pr-12 text-[#1f2a2a] outline-none sm:text-sm sm:leading-6"
        />
        
        <button
          type="submit"
          className="absolute bottom-0 right-0 top-0 flex items-center justify-center bg-[#c45b2d] px-4 text-white transition-colors hover:bg-[#ad4f27]"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;