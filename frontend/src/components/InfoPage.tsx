'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

interface InfoPageProps {
  title: string;
  description: string;
  points: string[];
}

export default function InfoPage({ title, description, points }: InfoPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <Navbar />
      <main className="flex-grow bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-10 max-w-5xl">
          <div className="bg-white border border-gray-200 rounded-3xl p-7 md:p-10 shadow-sm">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{title}</h1>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">{description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {points.map((point) => (
                <div key={point} className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-700">
                  {point}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/customer-service" className="px-5 py-2.5 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition-colors">
                Contact Support
              </Link>
              <Link href="/help" className="px-5 py-2.5 rounded-full border border-gray-300 text-gray-800 font-medium hover:border-black transition-colors">
                Browse Help Center
              </Link>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-gray-200 bg-white px-5 py-4 text-sm text-gray-600">
            AmazonX demo environment. Information on this page is sample content intended for development and QA.
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
