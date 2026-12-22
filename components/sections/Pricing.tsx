'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { NOT_INCLUDED, PLANS, SPEC_ROWS } from '@/content/pricing';

const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

type PlanDetail = {
  label: string;
  value: string | number;
  muted?: boolean;
};

export type PricingCardPlan = {
  name: string;
  tagline: string;
  short?: string;
  monthly: number | null;
  annual?: number | null;
  note?: string;
  featured?: boolean;
  cta: string;
  href: string;
  features: readonly string[];
  details?: readonly PlanDetail[];
};

const receptionistPlans = PLANS.map((plan) => ({
  ...plan,
  href: '/demo',
  details: SPEC_ROWS.map(({ key, label }) => ({
    label,
    value: plan.specs[key],
    muted: plan.specs[key] === NOT_INCLUDED,
  })),
}));

export function ReceptionistPricing() {
  return <PricingCards plans={receptionistPlans} annualBilling />;
}

function BillingPeriod({
  annual,
  onChange,
}: {
  annual: boolean;
  onChange: (annual: boolean) => void;
}) {
  return (
    <div className="mt-5 flex">
      <div
        role="group"
        aria-label="Billing period"
        className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white p-1 shadow-xs"
      >
        {[false, true].map((isAnnual) => (
          <button
            key={String(isAnnual)}
            type="button"
            aria-pressed={annual === isAnnual}
            onClick={() => onChange(isAnnual)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50',
              annual === isAnnual
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            )}
          >
            {isAnnual ? 'Annual' : 'Monthly'}
            {isAnnual && (
              <span className={cn(
                'rounded-full px-2 py-0.5 text-xs font-semibold transition-colors',
                annual ? 'bg-brand-500 text-white' : 'bg-brand-50 text-brand-700'
              )}>
                Save 20%
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function PlanPrice({ price, className }: { price: number | null; className: string }) {
  return (
    <>
      <span className={cn('font-display font-semibold tracking-tight text-slate-900 tabular-nums', className)}>
        {price === null ? 'Custom' : dollars.format(price)}
      </span>
      {price !== null && <span className="text-sm text-slate-500">/mo</span>}
    </>
  );
}

function PlanDetails({ details }: { details: readonly PlanDetail[] }) {
  return details.map(({ label, value, muted }) => (
    <div key={label} className="flex items-baseline justify-between gap-2 border-b border-slate-200 py-3">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className={cn('text-right text-sm font-semibold', muted ? 'text-slate-300' : 'text-slate-900')}>
        {typeof value === 'number' ? dollars.format(value) : value}
      </dd>
    </div>
  ));
}

function PlanFeatures({ features }: { features: readonly string[] }) {
  return (
    <ul className="mt-7 space-y-3">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3 text-sm">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
          <span className="text-slate-600">{feature}</span>
        </li>
      ))}
    </ul>
  );
}

function PlanAction({ plan, selected }: { plan: PricingCardPlan; selected: boolean }) {
  return (
    <Button
      variant={selected ? 'brand' : 'outline'}
      className="mt-6 h-auto min-h-11 w-full whitespace-normal py-2"
      asChild
    >
      <Link href={plan.href} aria-label={`${plan.cta} for ${plan.name}`} onClick={(event) => event.stopPropagation()}>
        {plan.cta}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function PricingCards({
  plans,
  annualBilling = false,
}: {
  plans: readonly PricingCardPlan[];
  annualBilling?: boolean;
}) {
  const [annual, setAnnual] = React.useState(annualBilling);
  const [selected, setSelected] = React.useState(
    plans.find((plan) => plan.featured)?.name ?? plans[0].name
  );
  const cardRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const tileRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const reducedMotion = useReducedMotion();
  const selectedPlan = plans.find((plan) => plan.name === selected) ?? plans[0];
  const hasFeaturedPlan = plans.some((plan) => plan.featured);
  const fourPlans = plans.length === 4;

  function planPrice(plan: PricingCardPlan) {
    return annual ? plan.annual ?? plan.monthly : plan.monthly;
  }

  function selectionProps(plan: PricingCardPlan, index: number) {
    const isSelected = plan.name === selected;
    return {
      role: 'radio',
      'aria-checked': isSelected,
      'aria-label': `${plan.name} plan`,
      tabIndex: isSelected ? 0 : -1,
      onClick: () => setSelected(plan.name),
      onKeyDown(event: React.KeyboardEvent) {
        if (event.target !== event.currentTarget) return;
        if (event.key === ' ' || event.key === 'Enter') {
          event.preventDefault();
          setSelected(plan.name);
          return;
        }

        const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
        const back = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
        if (!forward && !back) return;

        event.preventDefault();
        const next = plans[(index + (forward ? 1 : -1) + plans.length) % plans.length].name;
        setSelected(next);
        tileRefs.current[next]?.focus();
        cardRefs.current[next]?.focus();
      },
    };
  }

  return (
    <>
      {annualBilling && <BillingPeriod annual={annual} onChange={setAnnual} />}

      <div className={cn('lg:hidden', hasFeaturedPlan ? 'mt-10' : 'mt-6')}>
        <div
          role="radiogroup"
          aria-label="Choose a plan"
          className={cn('gap-2', fourPlans ? 'grid grid-cols-2' : 'flex items-end')}
        >
          {plans.map((plan, index) => {
            const isSelected = plan.name === selected;
            return (
              <button
                key={plan.name}
                type="button"
                {...selectionProps(plan, index)}
                ref={(element) => { tileRefs.current[plan.name] = element; }}
                className="min-w-0 flex-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2"
              >
                {plan.featured && (
                  <span className="block rounded-t-xl bg-brand-600 px-1 py-1 text-[0.65rem] font-semibold text-white">
                    Most popular
                  </span>
                )}
                <span
                  className={cn(
                    'relative flex h-[4.5rem] flex-col justify-center gap-0.5 rounded-b-xl border pl-2.5 pr-2.5 text-left transition-colors',
                    !plan.featured && 'rounded-t-xl',
                    isSelected
                      ? 'border-transparent bg-brand-sheen text-white'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-brand-500'
                  )}
                >
                  <span className={cn('text-sm font-semibold', !fourPlans && 'truncate')}>{plan.name}</span>
                  <span className={cn('w-full truncate pr-4 text-[0.7rem]', isSelected ? 'text-white/80' : 'text-slate-500')}>
                    {plan.short ?? (plan.monthly === null ? 'Custom' : `${dollars.format(plan.monthly)}/mo`)}
                  </span>
                  {isSelected && (
                    <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-brand-600">
                      <Check className="h-2.5 w-2.5" strokeWidth={4} />
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {!annualBilling && (
          <p className="mt-6 text-sm text-slate-600">{selectedPlan.tagline}</p>
        )}
        <dl className={annualBilling ? 'mt-8' : 'mt-4'}>
          <div className="flex items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
            <dt className="text-sm text-slate-500">
              {annual && selectedPlan.annual != null ? 'Billed annually' : 'Monthly price'}
            </dt>
            <dd>
              <PlanPrice price={planPrice(selectedPlan)} className="text-2xl" />
            </dd>
          </div>
          {selectedPlan.details && <PlanDetails details={selectedPlan.details} />}
        </dl>
        {!annualBilling && <PlanFeatures features={selectedPlan.features} />}
        <PlanAction plan={selectedPlan} selected />
        {selectedPlan.note && <p className="mt-3 text-center text-xs text-slate-500">{selectedPlan.note}</p>}
      </div>

      <div
        role="radiogroup"
        aria-label="Choose a plan"
        className={cn(
          'hidden items-start gap-3 lg:grid xl:gap-4',
          hasFeaturedPlan ? 'mt-10' : 'mt-6',
          fourPlans ? 'lg:grid-cols-2 xl:grid-cols-4' : 'lg:grid-cols-3'
        )}
      >
        {plans.map((plan, index) => {
          const price = planPrice(plan);
          const isSelected = plan.name === selected;
          const note = [annual && plan.annual != null ? 'Billed annually' : null, plan.note]
            .filter(Boolean)
            .join(' · ');
          return (
            <motion.div
              key={plan.name}
              {...selectionProps(plan, index)}
              ref={(element) => { cardRefs.current[plan.name] = element; }}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
              className={cn(
                'relative flex min-w-0 cursor-pointer flex-col rounded-3xl border bg-white p-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 focus-visible:ring-offset-2 xl:p-5',
                plan.featured && 'lg:-mt-4 lg:mb-4',
                isSelected
                  ? 'border-brand-500 shadow-glow ring-1 ring-brand-500'
                  : 'border-slate-200/80 shadow-card hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lifted'
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all',
                  isSelected
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-slate-200 bg-white text-transparent'
                )}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>

              {plan.featured && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-brand-700 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Most popular
                </span>
              )}

              <h4 className="pr-7 font-display text-lg font-semibold tracking-tight text-slate-900">{plan.name}</h4>
              <p className="mt-1 text-sm text-slate-500">{plan.tagline}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <PlanPrice price={price} className={fourPlans ? 'text-3xl' : 'text-4xl'} />
              </div>
              {annualBilling && <p className="mt-1 min-h-8 text-xs text-slate-600">{note}</p>}
              <PlanAction plan={plan} selected={isSelected} />
              <PlanFeatures features={plan.features} />
              {!annualBilling && plan.details && (
                <dl className="mt-4">
                  <PlanDetails details={plan.details} />
                </dl>
              )}
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
