'use client';

import CorporatePage from '@/components/footer-pages/CorporatePage';

export default function Page() {
  return (
    <CorporatePage
      eyebrow='Join The Team'
      title='Careers at AmazonX'
      intro='We build practical commerce tools with taste, speed, and reliability. Our teams ship customer-facing improvements every week.'
      highlights={['Remote-first collaboration', 'Transparent feedback culture', 'Quarterly learning stipend']}
      timeline={[
        { label: 'How We Hire', detail: 'Application review, project-based assessment, and team interview with clear scorecards.' },
        { label: 'How We Onboard', detail: 'New hires get a 30-day ramp plan, buddy support, and a structured architecture walkthrough.' },
        { label: 'How We Grow', detail: 'Role ladders, mentorship tracks, and biannual promotion calibration across teams.' },
        { label: 'How We Work', detail: 'Cross-functional pods own outcomes from discovery to release with measurable success metrics.' },
      ]}
    />
  );
}
