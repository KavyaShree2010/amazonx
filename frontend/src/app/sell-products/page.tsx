'use client';

import CommercePage from '@/components/footer-pages/CommercePage';

export default function Page() {
  return (
    <CommercePage
      title='Sell Products on AmazonX'
      subtitle='Launch physical product listings with inventory control and order visibility from day one.'
      steps={[
        { title: 'Create Catalog', body: 'Add product title, images, specs, category, and fulfillment settings.' },
        { title: 'Set Inventory', body: 'Track stock in real time and avoid overselling with low-stock warnings.' },
        { title: 'Grow Revenue', body: 'Use promotions and sponsored placements to improve conversion.' },
      ]}
      perks={['Simple onboarding flow', 'Built-in stock tracking', 'Order insights dashboard', 'Merchant support response within 24h']}
    />
  );
}
