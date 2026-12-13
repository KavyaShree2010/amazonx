'use client';

import CommercePage from '@/components/footer-pages/CommercePage';

export default function Page() {
  return (
    <CommercePage
      title='AmazonX Business Card'
      subtitle='Manage team spending with modern controls designed for growing operations.'
      steps={[
        { title: 'Issue Cards', body: 'Create virtual or physical cards per department or owner.' },
        { title: 'Set Rules', body: 'Define limits, categories, and approval policies.' },
        { title: 'Reconcile Faster', body: 'Export statements and classify transactions automatically.' },
      ]}
      perks={['Role-based controls', 'Monthly statements', 'Usage alerts', 'Simple reconciliation exports']}
    />
  );
}
