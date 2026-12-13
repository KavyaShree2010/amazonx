'use client';

import SupportPage from '@/components/footer-pages/SupportPage';

export default function Page() {
  return (
    <SupportPage
      title='Your Account'
      description='Manage profile details, security settings, payment methods, and purchase preferences in one place.'
      faqs={[
        { q: 'How do I update contact details?', a: 'Open account settings and edit email, name, or mobile contact information.' },
        { q: 'Can I manage multiple addresses?', a: 'Yes, add and label shipping addresses for faster checkout.' },
        { q: 'Where are saved payment methods?', a: 'Payment methods are managed inside account billing settings.' },
        { q: 'How do I sign out of all devices?', a: 'Use account security to end active sessions and reset credentials if needed.' },
      ]}
    />
  );
}
