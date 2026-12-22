'use client';

import { PricingCards } from './Pricing';

type Package = {
  name: string;
  monthly: number;
  summary: string;
  features: readonly string[];
  breakdown?: readonly { label: string; amount: number }[];
};

export function PackagePlans({
  plans,
  href,
  action,
  terms,
}: {
  plans: readonly Package[];
  href: string;
  action: string;
  terms: string;
}) {
  return (
    <>
      <PricingCards
        plans={plans.map((plan) => ({
          ...plan,
          tagline: plan.summary,
          details: plan.breakdown?.map(({ label, amount }) => ({
            label,
            value: amount,
          })),
          href,
          cta: action,
        }))}
      />
      <p className="mt-4 text-sm leading-relaxed text-slate-600">{terms}</p>
    </>
  );
}
