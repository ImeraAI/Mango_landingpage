export const PROVIDER_PLANS = [
  {
    name: 'Mango Core',
    monthly: 199,
    summary: 'Up to 2 technicians',
    features: [
      'AI call answering, call summaries, and lead capture',
      'Basic job qualification',
      'Booking, calendar, and job board',
      'Basic invoicing and dashboard',
    ],
  },
  {
    name: 'Mango Pro',
    monthly: 299,
    summary: 'Up to 5 technicians',
    features: [
      'Everything in Mango Core',
      'Configurable job qualification',
      'Schedule management and dispatch',
      'Technician and job status updates',
      'Customer notifications and reporting',
    ],
  },
  {
    name: 'Mango Scale',
    monthly: 449,
    summary: 'Up to 10 technicians',
    features: [
      'Everything in Mango Pro',
      'Advanced dispatch and priority routing',
      'Multi-team scheduling',
      'Operational reporting and workflow configuration',
      'Priority support',
    ],
  },
  {
    name: 'Mango Complete',
    monthly: 649,
    summary: 'Up to 10 technicians',
    features: [
      'Everything in Mango Scale',
      'Tailored call and qualification flows',
      'Advanced routing and management reporting reviews',
      'Priority onboarding and a named support contact',
    ],
  },
] as const;

export const COMPLETE_PLANS = [
  {
    name: 'Complete Local',
    monthly: 728,
    summary: 'Local Presence + Mango Core',
    features: [
      'Local visibility and starter paid search',
      'Core call handling, booking, and job management',
      '2 hours of human support per month',
    ],
  },
  {
    name: 'Complete Growth',
    monthly: 1268,
    summary: 'Local Growth + Mango Pro',
    features: [
      'Broader service-area marketing and managed ads',
      'Expanded scheduling and dispatch tools',
      '5 hours of human support per month',
    ],
  },
  {
    name: 'Complete Expansion',
    monthly: 1903,
    summary: 'Market Expansion + Mango Scale',
    features: [
      'Expanded local acquisition and researched prospects',
      'Advanced dispatch and multi-team operations',
      '10 hours of human support per month',
    ],
  },
  {
    name: 'Complete Leader',
    monthly: 2883,
    summary: 'Market Leader + Mango Complete',
    features: [
      'Expanded campaigns, prospect research, and review support',
      'Tailored workflows, advanced routing, and priority onboarding',
      '20 hours of human support per month',
    ],
  },
] as const;
