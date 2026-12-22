import Link from 'next/link';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  CalendarCheck,
  MapPin,
  MessageSquareText,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GROWTH_ASSESSMENT } from '@/content/growth';

const steps = [
  {
    icon: MapPin,
    title: 'Get found locally',
    description: 'Show up in more local searches with Google Ads, your Business Profile, and service pages.',
  },
  {
    icon: MessageSquareText,
    title: 'Qualify the inquiry',
    description: 'Capture the job details and follow up while the customer is still looking.',
  },
  {
    icon: CalendarCheck,
    title: 'Book and run the job',
    description: 'Move work into Mango’s scheduling, dispatch, and invoicing workflows.',
  },
];

export function GrowthEngine() {
  return (
    <section id="lead-generation" aria-labelledby="growth-heading" className="container py-12 sm:py-16">
      <div className="grid overflow-hidden rounded-[2rem] border border-brand-100 bg-brand-50 shadow-soft lg:grid-cols-[1fr_1fr]">
        <div className="px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            Mango Growth Engine
          </p>
          <h2
            id="growth-heading"
            className="mt-4 max-w-[13ch] text-balance font-display text-[2.4rem] font-semibold leading-[1.05] tracking-tightest text-slate-950 sm:text-5xl xl:text-[3.65rem]"
          >
            Get found locally. <span className="text-brand-800">Book more jobs.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-700 sm:text-lg">
            Reach homeowners in the areas you serve. Use Growth Engine for local marketing on its own, or pair it with Mango’s booking and dispatch tools.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal bg-brand-800 py-3 text-white hover:bg-brand-900">
              <Link href={GROWTH_ASSESSMENT}>
                Request a growth assessment
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
            <a
              href="#growth-pricing"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-semibold text-brand-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700"
            >
              See growth packages
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative isolate overflow-hidden bg-brand-950 px-5 py-7 sm:px-10 sm:py-10 lg:flex lg:items-center lg:px-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(52,211,153,0.3),transparent_63%),linear-gradient(rgba(167,243,208,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(167,243,208,0.09)_1px,transparent_1px)] bg-[size:auto,32px_32px,32px_32px]"
          />
          <div className="mx-auto w-full max-w-lg">
            <div className="mb-4 flex items-center justify-between gap-3 text-brand-100">
              <h3 className="font-display text-base font-semibold text-brand-100">From local search to booked job</h3>
              <ArrowDownRight className="h-5 w-5 shrink-0 text-brand-300" aria-hidden="true" />
            </div>
            <ol className="relative space-y-2.5">
              {steps.map(({ icon: Icon, title, description }) => (
                <li key={title} className="relative flex items-start gap-3 rounded-2xl border border-brand-200/25 bg-brand-900 px-3 py-3.5 shadow-sm sm:gap-4 sm:px-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold leading-snug text-white">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-brand-100">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
