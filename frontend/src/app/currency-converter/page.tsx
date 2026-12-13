'use client';

import CommercePage from '@/components/footer-pages/CommercePage';

export default function Page() {
  return (
    <CommercePage
      title='AmazonX Currency Converter'
      subtitle='See localized estimates at checkout and reduce surprises in final payment.'
      steps={[
        { title: 'Select Currency', body: 'Choose a supported destination currency.' },
        { title: 'Preview Cost', body: 'Review converted totals before payment confirmation.' },
        { title: 'Complete Order', body: 'Pay in your selected currency where available.' },
      ]}
      perks={['Checkout visibility', 'Supported-currency list', 'Clear conversion estimates', 'Simple preference management']}
    />
  );
}
