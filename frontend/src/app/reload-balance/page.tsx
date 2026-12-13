'use client';

import CommercePage from '@/components/footer-pages/CommercePage';

export default function Page() {
  return (
    <CommercePage
      title='Reload Your Balance'
      subtitle='Top up your account for faster checkout and predictable spending.'
      steps={[
        { title: 'Choose Amount', body: 'Select one-time or recurring reload amounts.' },
        { title: 'Pick Funding Method', body: 'Use saved cards or approved payment options.' },
        { title: 'Confirm & Track', body: 'Review successful reloads in balance activity.' },
      ]}
      perks={['Instant balance updates', 'Auto-reload options', 'Clear transaction history', 'Low-friction checkout']}
    />
  );
}
