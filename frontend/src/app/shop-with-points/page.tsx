'use client';

import CommercePage from '@/components/footer-pages/CommercePage';

export default function Page() {
  return (
    <CommercePage
      title='Shop with Points'
      subtitle='Redeem rewards directly at checkout with clear conversion and balance visibility.'
      steps={[
        { title: 'Check Balance', body: 'View available points and eligible products.' },
        { title: 'Apply at Checkout', body: 'Use full or partial redemption during payment.' },
        { title: 'Track Redemptions', body: 'See redemptions by order in account history.' },
      ]}
      perks={['Split payment support', 'Order-level redemption history', 'No hidden conversion fees', 'Eligible-product indicators']}
    />
  );
}
