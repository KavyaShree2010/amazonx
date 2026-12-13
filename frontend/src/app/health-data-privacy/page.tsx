'use client';

import LegalPage from '@/components/footer-pages/LegalPage';

export default function Page() {
  return (
    <LegalPage
      title='Consumer Health Data Privacy Disclosure'
      summary='This disclosure describes how health-related data categories, when applicable, are handled in the platform.'
      updatedOn='March 20, 2026'
      sections={[
        { heading: 'Scope', text: 'Health-related data may arise in limited product categories and support interactions.' },
        { heading: 'Processing and Retention', text: 'Data is processed for service delivery, retained only as necessary, and protected by access controls.' },
        { heading: 'Requests and Rights', text: 'Users may contact support to request information or actions where required by law.' },
      ]}
    />
  );
}
