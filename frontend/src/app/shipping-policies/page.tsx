'use client';

import SupportPage from '@/components/footer-pages/SupportPage';

export default function Page() {
  return (
    <SupportPage
      title='Shipping Rates & Policies'
      description='Shipping options are calculated by destination, service level, and package profile.'
      faqs={[
        { q: 'How are shipping rates calculated?', a: 'Rates depend on location, delivery speed, and order dimensions.' },
        { q: 'Do you offer free shipping?', a: 'Eligible orders can qualify based on promotional thresholds and region.' },
        { q: 'Can I change delivery options after ordering?', a: 'Some orders allow delivery preference updates before dispatch.' },
        { q: 'How do international duties work?', a: 'Import duties and taxes may apply depending on destination regulations.' },
      ]}
    />
  );
}
