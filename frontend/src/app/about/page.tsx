'use client';

import CorporatePage from '@/components/footer-pages/CorporatePage';

export default function Page() {
  return (
    <CorporatePage
      eyebrow='Who We Are'
      title='About AmazonX'
      intro='AmazonX is a full-stack commerce demo focused on real user flows: discover, compare, buy, and manage post-purchase with confidence.'
      highlights={['Clear pricing patterns', 'Verified review workflow', 'Search + category navigation']}
      timeline={[
        { label: 'Frontend', detail: 'Next.js App Router with reusable components and context-driven state.' },
        { label: 'Backend', detail: 'Spring Boot APIs for products, cart, orders, reviews, and alerts.' },
        { label: 'Data Model', detail: 'Relational entities designed for realistic commerce scenarios and growth.' },
        { label: 'Experience Goal', detail: 'Reduce friction at every step and keep trust signals visible throughout the journey.' },
      ]}
    />
  );
}
