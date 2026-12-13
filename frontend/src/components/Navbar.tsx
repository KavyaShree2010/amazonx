'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useUser } from '@/context/UserContext';
import SearchBar from './SearchBar';

const Navbar = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();
  const { user, logout } = useUser();
  const pathname = usePathname();

  // Highlight active link
  const isActive = (path: string) => pathname === path;

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-[#d8c8aa] bg-[#f9f6ef]/95 backdrop-blur px-4 py-3 text-[#1f2a2a]">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3">
        {/* Logo */}
        <Link href="/" className="group flex flex-col items-start rounded-lg border border-[#d8c8aa] bg-[#fffdf8] px-3 py-2 transition-all hover:border-[#c45b2d]">
          <span className="display-font text-xl font-semibold tracking-tight">Amazon<span className="text-[#c45b2d]">X</span></span>
          <span className="ml-0.5 text-[10px] leading-none text-[#526160]">Curated Daily Essentials</span>
        </Link>

        {/* Search */}
        <SearchBar />

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* User Account */}
          {user ? (
            <div className="group relative flex cursor-pointer flex-col rounded-lg border border-[#d8c8aa] bg-[#fffdf8] px-3 py-2 transition-all hover:border-[#c45b2d]">
              <span className="text-[11px] leading-none text-[#526160]">Hello, {user.name}</span>
              <span className="mt-1 flex items-center gap-1 text-sm font-semibold leading-none">
                Account & Lists
                <svg className="mt-0.5 h-3 w-3 text-[#526160]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
              
              {/* Dropdown Menu */}
              <div className="invisible absolute right-0 top-[110%] z-50 w-64 rounded-xl border border-[#d8c8aa] bg-[#fffdf8] py-3 text-[#1f2a2a] opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="border-b border-[#efe5d3] px-5 pb-3">
                  <p className="font-semibold text-lg">Your Account</p>
                  <p className="text-sm text-[#526160]">{user.email}</p>
                </div>
                <div className="py-2">
                  <Link href="/orders" className="block px-5 py-2 text-sm text-[#1f2a2a] hover:bg-[#f5f1e8] hover:text-[#c45b2d]">Your Orders</Link>
                  <Link href="/lists" className="block px-5 py-2 text-sm text-[#1f2a2a] hover:bg-[#f5f1e8] hover:text-[#c45b2d]">Your Lists</Link>
                  <Link href="/admin" className="block px-5 py-2 text-sm text-[#1f2a2a] hover:bg-[#f5f1e8] hover:text-[#c45b2d]">Admin</Link>
                  <button onClick={logout} className="mt-2 w-full border-t border-[#efe5d3] px-5 pt-3 text-left text-sm text-[#1f2a2a] hover:bg-[#f5f1e8] hover:text-[#c45b2d]">
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link href="/login" className="flex flex-col rounded-lg border border-[#d8c8aa] bg-[#fffdf8] px-3 py-2 transition-all hover:border-[#c45b2d]">
              <span className="text-[11px] leading-none text-[#526160]">Hello, sign in</span>
              <span className="mt-1 text-sm font-semibold leading-none">Account & Lists</span>
            </Link>
          )}

          {/* Cart */}
          <Link 
            href="/cart" 
            className={`relative flex items-end rounded-lg border px-3 py-2 transition-all ${isActive('/cart') ? 'border-[#c45b2d] bg-[#fff3ec]' : 'border-[#d8c8aa] bg-[#fffdf8] hover:border-[#c45b2d]'}`}
          >
            <div className="relative flex items-center">
              <span className="absolute -top-3 left-4 text-[16px] font-bold leading-none text-[#c45b2d]">
                {totalItems}
              </span>
              <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <span className="mb-1 hidden text-sm font-semibold leading-none sm:block">Cart</span>
          </Link>
        </div>
        </div>
      </nav>

      {/* Sub Navigation */}
      <div className="border-b border-[#d8c8aa] bg-[#efe5d3]/60 px-4 py-2 text-sm text-[#1f2a2a]">
        <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto whitespace-nowrap hide-scrollbar">
        <Link href="/" className="flex items-center gap-1 rounded-full border border-[#d8c8aa] bg-[#fffdf8] px-3 py-1 font-medium transition-colors hover:border-[#c45b2d] hover:text-[#c45b2d]">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          All
        </Link>
        <Link href="/deals" className="rounded-full px-2 py-1 text-[13px] transition-all hover:text-[#c45b2d]">Today's Deals</Link>
        <Link href="/customer-service" className="rounded-full px-2 py-1 text-[13px] transition-all hover:text-[#c45b2d]">Customer Service</Link>
        <Link href="/registry" className="rounded-full px-2 py-1 text-[13px] transition-all hover:text-[#c45b2d]">Registry</Link>
        <Link href="/gift-cards" className="rounded-full px-2 py-1 text-[13px] transition-all hover:text-[#c45b2d]">Gift Cards</Link>
        <Link href="/sell" className="rounded-full px-2 py-1 text-[13px] transition-all hover:text-[#c45b2d]">Sell</Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;