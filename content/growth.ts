export const GROWTH_ASSESSMENT = '/growth-assessment';

export const GROWTH_PLANS = [
  {
    name: 'Local Presence',
    description: 'Build a stronger local footprint.',
    fee: 299,
    ads: 250,
    features: [
      'Google Business Profile and website optimization',
      'Up to 3 service pages and local listings in 1 service area',
      'Starter Google Ads setup and monthly reporting',
    ],
  },
  {
    name: 'Local Growth',
    description: 'Generate demand across nearby areas.',
    fee: 499,
    ads: 500,
    features: [
      'Everything in Local Presence',
      'Up to 5 services and 3 target areas',
      'Google Ads management and local content',
      'Landing-page and call-conversion optimization',
    ],
  },
  {
    name: 'Market Expansion',
    description: 'Reach new areas and commercial prospects.',
    fee: 749,
    ads: 750,
    features: [
      'Everything in Local Growth',
      'Up to 8 services and 5 target areas',
      'Additional content and landing pages',
      'Research on up to 100 outbound prospects per month',
    ],
  },
  {
    name: 'Market Leader',
    description: 'Run a broader managed growth program.',
    fee: 1299,
    ads: 1000,
    features: [
      'Expanded service areas, multiple campaigns, and landing pages',
      'Research on up to 250 outbound prospects per month',
      'Review support and priority growth reviews',
    ],
  },
] as const;
