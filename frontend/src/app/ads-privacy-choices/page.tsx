'use client';

import LegalPage from '@/components/footer-pages/LegalPage';

export default function Page() {
  return (
    <LegalPage
      title='Your Ads Privacy Choices'
      summary='Manage ad personalization preferences and understand how ad-related settings affect your browsing experience.'
      updatedOn='March 20, 2026'
      sections={[
        { heading: 'Personalization Options', text: 'Users can enable or disable personalized ad experiences from account preferences.' },
        { heading: 'Signals We Use', text: 'Ad relevance may use browsing context, category interest, and past interactions where permitted.' },
        { heading: 'Preference Updates', text: 'Privacy choices can be changed any time and updates apply to future ad experiences.' },
      ]}
    />
  );
}
