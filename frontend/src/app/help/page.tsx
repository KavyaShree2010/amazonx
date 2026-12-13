'use client';

import SupportPage from '@/components/footer-pages/SupportPage';

export default function Page() {
  return (
    <SupportPage
      title='Help Center'
      description='Find quick guidance for account, orders, payments, and product-related issues.'
      faqs={[
        { q: 'Where can I track my order?', a: 'Open Orders and select the order to see status and shipping updates.' },
        { q: 'How do returns work?', a: 'Eligible products can be returned within the policy window from your order detail.' },
        { q: 'How do price alerts work?', a: 'Set a target price on product pages and get notified when conditions match.' },
        { q: 'How can I report a listing issue?', a: 'Use Customer Service and include product title or URL for faster handling.' },
      ]}
    />
  );
}
