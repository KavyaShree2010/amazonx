'use client';

import CommercePage from '@/components/footer-pages/CommercePage';

export default function Page() {
  return (
    <CommercePage
      title='Advertise Your Products'
      subtitle='Run targeted campaigns that prioritize product relevance over noisy reach.'
      steps={[
        { title: 'Choose Placement', body: 'Select search, category, or recommendation surfaces.' },
        { title: 'Control Budget', body: 'Set daily budget caps and performance goals.' },
        { title: 'Optimize Creative', body: 'Test visuals and copy with conversion feedback.' },
      ]}
      perks={['Keyword-level controls', 'Spend guardrails', 'Creative testing workflow', 'Actionable campaign reporting']}
    />
  );
}
