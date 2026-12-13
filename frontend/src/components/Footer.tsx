import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[#d8c8aa] bg-[#1f2a2a] text-white">
      {/* Back to top feature */}
      <a href="#" className="block border-b border-white/10 bg-[#2a3b3b] py-4 text-center text-[13px] font-medium transition-colors hover:bg-[#335050]">
        Back to top
      </a>

      {/* Main Footer Content */}
      <div className="mx-auto grid max-w-[1100px] grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4 md:px-0">
        <div>
          <h3 className="mb-4 text-[16px] font-bold">Get to Know Us</h3>
          <ul className="space-y-2 text-[14px] text-[#bfcfcf]">
            <li><Link href="/careers" className="hover:underline">Careers</Link></li>
            <li><Link href="/blog" className="hover:underline">Blog</Link></li>
            <li><Link href="/about" className="hover:underline">About AmazonX</Link></li>
            <li><Link href="/investor-relations" className="hover:underline">Investor Relations</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="mb-4 text-[16px] font-bold">Make Money with Us</h3>
          <ul className="space-y-2 text-[14px] text-[#bfcfcf]">
            <li><Link href="/sell-products" className="hover:underline">Sell products on AmazonX</Link></li>
            <li><Link href="/sell-apps" className="hover:underline">Sell apps on AmazonX</Link></li>
            <li><Link href="/affiliate-program" className="hover:underline">Become an Affiliate</Link></li>
            <li><Link href="/advertise-products" className="hover:underline">Advertise Your Products</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-[16px] font-bold">AmazonX Payment Products</h3>
          <ul className="space-y-2 text-[14px] text-[#bfcfcf]">
            <li><Link href="/business-card" className="hover:underline">AmazonX Business Card</Link></li>
            <li><Link href="/shop-with-points" className="hover:underline">Shop with Points</Link></li>
            <li><Link href="/reload-balance" className="hover:underline">Reload Your Balance</Link></li>
            <li><Link href="/currency-converter" className="hover:underline">AmazonX Currency Converter</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-[16px] font-bold">Let Us Help You</h3>
          <ul className="space-y-2 text-[14px] text-[#bfcfcf]">
            <li><Link href="/covid-19" className="hover:underline">AmazonX and COVID-19</Link></li>
            <li><Link href="/account" className="hover:underline">Your Account</Link></li>
            <li><Link href="/orders" className="hover:underline">Your Orders</Link></li>
            <li><Link href="/shipping-policies" className="hover:underline">Shipping Rates & Policies</Link></li>
            <li><Link href="/help" className="hover:underline">Help</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex flex-col items-center justify-center border-t border-white/10 bg-[#182222] py-8">
        <div className="mb-4 flex flex-col items-center gap-6 text-[12px] text-[#9fb2b2] md:flex-row">
          <Link href="/conditions-of-use" className="hover:underline">Conditions of Use</Link>
          <Link href="/privacy-notice" className="hover:underline">Privacy Notice</Link>
          <Link href="/health-data-privacy" className="hover:underline">Consumer Health Data Privacy Disclosure</Link>
          <Link href="/ads-privacy-choices" className="hover:underline">Your Ads Privacy Choices</Link>
        </div>
        <p className="text-[12px] text-[#9fb2b2]">
          © 1996-{new Date().getFullYear()}, AmazonX.com, Inc. or its affiliates
        </p>
      </div>
    </footer>
  );
};

export default Footer;