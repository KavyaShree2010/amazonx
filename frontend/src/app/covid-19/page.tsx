'use client';

import SupportPage from '@/components/footer-pages/SupportPage';

export default function Page() {
  return (
    <SupportPage
      title='AmazonX and COVID-19'
      description='Operational updates and support information for fulfillment or delivery disruptions.'
      faqs={[
        { q: 'Are delivery windows affected?', a: 'Some regions can experience temporary delays during local restrictions.' },
        { q: 'What safety steps are taken?', a: 'Fulfillment follows packaging and handling protocols aligned with local guidance.' },
        { q: 'Can I cancel delayed orders?', a: 'Eligible delayed orders can be canceled from the Orders page before dispatch.' },
        { q: 'How do I report urgent issues?', a: 'Use Customer Service with order ID to prioritize a response.' },
      ]}
    />
  );
}
