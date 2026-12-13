'use client';

import LegalPage from '@/components/footer-pages/LegalPage';

export default function Page() {
  return (
    <LegalPage
      title='Privacy Notice'
      summary='This notice explains what personal data we collect, how we process it, and how users can control their data.'
      updatedOn='March 20, 2026'
      sections={[
        { heading: 'Data We Collect', text: 'We collect account details, transaction data, and interaction events needed to deliver the service.' },
        { heading: 'How Data Is Used', text: 'Data supports order fulfillment, fraud prevention, support quality, and product experience improvements.' },
        { heading: 'Your Controls', text: 'Users can update profile information, manage preferences, and request support for privacy-related actions.' },
      ]}
    />
  );
}
