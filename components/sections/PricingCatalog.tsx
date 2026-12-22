'use client';

import * as React from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { CalendarCheck, ChevronRight, Layers3, PhoneCall, TrendingUp } from 'lucide-react';
import { Section } from '@/components/primitives/Section';
import { GROWTH_ASSESSMENT, GROWTH_PLANS } from '@/content/growth';
import { COMPLETE_PLANS, PROVIDER_PLANS } from '@/content/operations-pricing';
import { PackagePlans } from './PackagePlans';
import { ReceptionistPricing } from './Pricing';

const categories = [
  {
    id: 'pricing',
    name: 'AI Receptionist',
    short: 'AI voice agents',
    description: 'Answer calls, book jobs, and follow up with customers. Choose a plan based on your team and call volume.',
    icon: PhoneCall,
  },
  {
    id: 'growth-pricing',
    name: 'Growth Engine',
    short: 'Local lead generation',
    description: 'Build local visibility with search optimization, managed campaigns, and prospect research on select packages.',
    icon: TrendingUp,
    plans: GROWTH_PLANS.map(({ name, description, fee, ads, features }) => ({
      name,
      monthly: fee + ads,
      summary: description,
      features,
      breakdown: [
        { label: 'Mango service fee', amount: fee },
        { label: 'Advertising budget', amount: ads },
      ],
    })),
    href: GROWTH_ASSESSMENT,
    action: 'Request a growth assessment',
    terms: 'Monthly totals include the Mango service fee and a separate campaign budget. Ad spend and prospect research do not guarantee leads or booked jobs.',
  },
  {
    id: 'provider-pricing',
    name: 'Provider Management',
    short: 'Booking, dispatch, and jobs',
    description: 'Coordinate work from the first inquiry through job completion. Choose a package based on technician count and the workflows you need.',
    icon: CalendarCheck,
    plans: PROVIDER_PLANS,
    href: '/demo',
    action: 'Book a demo',
    terms: 'Technician limits are listed on each package. Confirm your workflow and package scope during onboarding.',
  },
  {
    id: 'complete-pricing',
    name: 'Complete Mango',
    short: 'Growth and operations',
    description: 'Pair Growth Engine with Provider Management and monthly human support. Each bundle applies 10% off the platform subscription.',
    icon: Layers3,
    plans: COMPLETE_PLANS,
    href: '/contact',
    action: 'Talk to Mango',
    terms: 'Monthly totals include the advertising budget and discounted platform subscription. Human-support hours are monthly allowances, with scope agreed during onboarding.',
  },
] as const;

function categoryFromHash() {
  const id = window.location.hash.slice(1);
  return categories.find((category) => category.id === id)?.id ?? 'pricing';
}

export function PricingCatalog() {
  const [category, setCategory] = React.useState<string>('pricing');
  const [desktop, setDesktop] = React.useState(false);

  React.useEffect(() => {
    const syncCategory = () => setCategory(categoryFromHash());
    const media = window.matchMedia('(min-width: 1024px)');
    const syncLayout = () => setDesktop(media.matches);
    syncCategory();
    syncLayout();
    window.addEventListener('hashchange', syncCategory);
    window.addEventListener('popstate', syncCategory);
    media.addEventListener('change', syncLayout);
    return () => {
      window.removeEventListener('hashchange', syncCategory);
      window.removeEventListener('popstate', syncCategory);
      media.removeEventListener('change', syncLayout);
    };
  }, []);

  function selectCategory(id: string) {
    setCategory(id);
    window.history.replaceState(window.history.state, '', `#${id}`);
  }

  return (
    <Section id="pricing" tone="muted" spacing="sm" containerClassName="max-w-[84rem]">
      {categories.slice(1).map(({ id }) => (
        <div key={id} id={id} />
      ))}
      <h2 className="font-display text-3xl font-semibold tracking-tightest text-slate-950 sm:text-5xl">
        Mango pricing
      </h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
        Compare plans for AI call answering, lead generation, job management, or a combined package.
      </p>

      <Tabs.Root value={category} onValueChange={selectCategory} orientation={desktop ? 'vertical' : 'horizontal'} className="mt-7 grid gap-6 lg:grid-cols-[12.5rem_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-8">
        <Tabs.List aria-label="Pricing categories" className="grid grid-cols-2 gap-2 self-start rounded-3xl border border-slate-200 bg-white p-2 shadow-card lg:grid-cols-1">
          {categories.map(({ id, name, short, icon: Icon }) => (
            <Tabs.Trigger
              key={id}
              value={id}
              className="group flex min-h-14 min-w-0 items-center gap-2 rounded-2xl px-2.5 py-2.5 text-left transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700 data-[state=active]:bg-brand-50 data-[state=active]:ring-1 data-[state=active]:ring-inset data-[state=active]:ring-brand-200 lg:px-3"
            >
              <Icon className="h-4 w-4 shrink-0 text-brand-800" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold leading-tight text-slate-900 group-data-[state=active]:text-brand-900">{name}</span>
                <span className="mt-1 hidden text-xs leading-snug text-slate-600 sm:block">{short}</span>
              </span>
              <ChevronRight className="hidden h-4 w-4 shrink-0 text-brand-800 lg:group-data-[state=active]:block" aria-hidden="true" />
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {categories.map((item) => (
          <Tabs.Content
            key={item.id}
            value={item.id}
            forceMount
            hidden={category !== item.id}
            className="min-w-0 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700"
          >
            <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{item.name}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{item.description}</p>
            {'plans' in item ? (
              <PackagePlans plans={item.plans} href={item.href} action={item.action} terms={item.terms} />
            ) : (
              <ReceptionistPricing />
            )}
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </Section>
  );
}
