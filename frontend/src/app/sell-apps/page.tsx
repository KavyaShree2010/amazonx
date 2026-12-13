'use client';

import CommercePage from '@/components/footer-pages/CommercePage';

export default function Page() {
  return (
    <CommercePage
      title='Sell Apps on AmazonX'
      subtitle='Publish digital tools and subscriptions with clear listing, pricing, and support expectations.'
      steps={[
        { title: 'Submit Listing', body: 'Provide screenshots, pricing model, compatibility, and support policy.' },
        { title: 'Review & Approve', body: 'Our review checks clarity, quality, and customer value before publishing.' },
        { title: 'Scale Adoption', body: 'Use featured collections and campaign placements to reach buyers.' },
      ]}
      perks={['Subscription-ready billing', 'Digital product pages', 'Performance analytics', 'Policy-guided launch checklist']}
    />
  );
}
