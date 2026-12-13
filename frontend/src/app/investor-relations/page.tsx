'use client';

import CorporatePage from '@/components/footer-pages/CorporatePage';

export default function Page() {
  return (
    <CorporatePage
      eyebrow='Company Snapshot'
      title='Investor Relations'
      intro='We prioritize sustainable growth through conversion quality, retention, and operational efficiency.'
      highlights={['Cohort retention tracking', 'Unit economics visibility', 'Roadmap accountability']}
      timeline={[
        { label: 'Performance Metrics', detail: 'Monthly reporting across conversion, repeat purchase rate, and support resolution time.' },
        { label: 'Capital Allocation', detail: 'Investment focus on product quality, developer productivity, and platform reliability.' },
        { label: 'Risk Management', detail: 'Security, compliance, and quality gates integrated into release workflows.' },
        { label: 'Contact', detail: 'For partner and investor inquiries: ir@amazonx.local.' },
      ]}
    />
  );
}
