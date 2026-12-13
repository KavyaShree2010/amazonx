'use client';

import CorporatePage from '@/components/footer-pages/CorporatePage';

export default function Page() {
  return (
    <CorporatePage
      eyebrow='Stories & Releases'
      title='AmazonX Blog'
      intro='A behind-the-scenes look at design decisions, shipping improvements, and product strategy.'
      highlights={['Weekly release notes', 'Engineering deep dives', 'Customer research updates']}
      timeline={[
        { label: 'Product Notes', detail: 'What changed this sprint, why it matters, and how to use it.' },
        { label: 'Design Journal', detail: 'Patterns that improve clarity, accessibility, and trust on storefront pages.' },
        { label: 'Performance Lab', detail: 'Load-time benchmarks and optimization work that improves buying flow.' },
        { label: 'Roadmap Signals', detail: 'Themes we are exploring next and how feedback influences priority.' },
      ]}
    />
  );
}
