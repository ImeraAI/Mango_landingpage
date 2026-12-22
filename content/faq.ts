/**
 * FAQ copy shared by the rendered accordion and structured data.
 *
 * Shared by the rendered accordion and the FAQPage JSON-LD so the two can
 * never disagree — Google treats structured data that isn't visible on the
 * page as a policy violation, and the only reliable way to keep them in sync
 * is to render both from the same array.
 *
 * Answers are plain strings, not JSX, for the same reason: JSON-LD needs text.
 */
export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: 'How human-like does the AI sound?',
    a: 'Mango’s voice models are engineered to sound indistinguishable from a person. It pauses, breathes, and reacts naturally to interruptions. No robotic scripts, no awkward hold music. Most callers never realize they’re speaking with AI.',
  },
  {
    // This answer used to promise direct sync with ServiceTitan, Housecall Pro
    // and Jobber — the same three the integrations section labels "coming
    // soon" two screens further up the page. Contradicting yourself on one
    // page costs more trust than the missing integration ever would, so the
    // answer now matches the list in content/integrations.ts.
    q: 'Does it integrate with my existing software?',
    a: 'It works with the phone number you already advertise: you forward your line to Mango, nothing is ported, and nothing is replaced. Bookings reach your team today as calendar invites that land in Google, Outlook or Apple calendars, plus email summaries and written job sheets, and Mango handles WhatsApp and SMS alongside the phone. Direct two-way sync with ServiceTitan, Housecall Pro, Jobber, QuickBooks, Stripe and Zapier is still in build, and we list exactly what is live versus planned on the integrations page rather than implying it already ships.',
  },
  {
    q: 'What happens if the AI can’t answer a question?',
    a: 'If a call gets complex or a customer is upset, Mango smoothly hands off to a designated human fallback number, or takes a detailed message for your team to review. The customer is never left stranded.',
  },
  {
    q: 'How long does it take to set up the AI Receptionist?',
    a: 'Most teams are live within a day. We train Mango on your services, pricing, service area, and emergency protocols, then connect your calendar and phone number. No new hardware, no disruption to your current line.',
  },
  {
    q: 'Can it tell an emergency from routine work?',
    a: 'Absolutely. Triage is core to how Mango works. It recognizes urgent situations like burst pipes, no-heat calls, or electrical hazards and prioritizes dispatch, while quoting and scheduling routine jobs into open slots.',
  },
  {
    q: 'Is my customer data secure?',
    a: 'Your data is encrypted in transit and at rest, access is tightly controlled, and you always own your records. Enterprise plans add SSO, audit logging, and additional compliance controls.',
  },
];

export const HOMEPAGE_FAQS: Faq[] = [
  {
    q: 'Which Mango option should I start with?',
    a: 'Start with AI Receptionist if you mainly need calls answered and appointments booked. Choose Growth Engine to bring in more local inquiries, Provider Management to run bookings and dispatch for work you already get, or Complete Mango to combine Growth Engine and Provider Management with monthly human support.',
  },
  {
    q: 'How does Growth Engine bring in new inquiries?',
    a: 'Mango helps customers find your business through local search, service pages, and managed Google Ads. Some packages also include commercial prospect research. Your monthly budget shows the Mango service fee and ad spend separately. Lead volume and booked jobs vary.',
  },
  {
    q: 'Can I use Mango if I coordinate independent service providers?',
    a: 'Yes. Your business can use Provider Management to capture and qualify inquiries, schedule jobs, and dispatch work to the providers you already work with. Your team decides who takes each job, and your technicians or providers perform the work.',
  },
  ...FAQS,
];

export const PRICING_FAQS: Faq[] = [
  {
    q: 'Can I buy a Mango plan on its own?',
    a: 'Yes. You can choose an AI Receptionist, Growth Engine, or Provider Management plan on its own. Complete Mango bundles Growth Engine and Provider Management with monthly human support.',
  },
  {
    q: 'How does AI Receptionist billing work?',
    a: 'Starter and Pro offer monthly and annual billing. The Annual view shows the monthly equivalent of the annual price. Starter charges per call, Pro includes a monthly call allowance with a fee for additional calls, and Enterprise uses custom pricing.',
  },
  {
    q: 'Can I try AI Receptionist before paying?',
    a: 'Yes. AI Receptionist has a 14-day free trial with no credit card required. You can start the trial from the Starter or Pro plan card.',
  },
  {
    q: 'Does Growth Engine pricing include Google Ads spend?',
    a: 'Yes. The monthly total includes the Mango service fee and a separate advertising budget. Each Growth Engine card shows both amounts. Lead and booking volumes vary by campaign.',
  },
  {
    q: 'How many technicians can I manage with Provider Management?',
    a: 'Mango Core supports up to 2 technicians, Mango Pro supports up to 5, and Mango Scale and Mango Complete each support up to 10. Compare the cards for features such as dispatch, routing, and multi-team scheduling.',
  },
  {
    q: 'What is included in the Complete Mango price?',
    a: 'Each Complete Mango total includes the Growth Engine advertising budget and a platform subscription with a 10% discount. The selected bundle also includes a monthly human support allowance. The number of hours is listed on each bundle card.',
  },
];
