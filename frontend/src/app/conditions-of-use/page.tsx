'use client';

import LegalPage from '@/components/footer-pages/LegalPage';

export default function Page() {
  return (
    <LegalPage
      title='Conditions of Use'
      summary='These terms govern your access to and use of AmazonX services, products, and platform features.'
      updatedOn='March 20, 2026'
      sections={[
        { heading: 'Service Access', text: 'By using AmazonX, you agree to use services lawfully and provide accurate account information.' },
        { heading: 'Purchases and Returns', text: 'Order acceptance, pricing, and returns are subject to product-specific and region-specific policy terms.' },
        { heading: 'Content and Conduct', text: 'Users may not submit harmful, fraudulent, or infringing content in reviews, profiles, or messages.' },
      ]}
    />
  );
}
