'use client';

import CommercePage from '@/components/footer-pages/CommercePage';

export default function Page() {
  return (
    <CommercePage
      title='Affiliate Program'
      subtitle='Earn commissions by recommending products your audience genuinely needs.'
      steps={[
        { title: 'Apply', body: 'Tell us about your audience and content channels.' },
        { title: 'Share Links', body: 'Generate trackable links for products and categories.' },
        { title: 'Get Paid', body: 'Receive monthly payouts for qualified purchases.' },
      ]}
      perks={['Transparent attribution windows', 'Real-time click tracking', 'Monthly payout schedule', 'Creator resource hub']}
    />
  );
}
