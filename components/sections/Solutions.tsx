import Link from 'next/link';
import { ArrowRight, CalendarCheck, Layers3, TrendingUp } from 'lucide-react';
import { Section } from '@/components/primitives/Section';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const solutions = [
  {
    icon: TrendingUp,
    title: 'Growth Engine',
    description: 'Build your own local pipeline with search optimization, managed ads, and targeted prospect research on eligible packages.',
    action: 'Explore growth packages',
    href: '#growth-pricing',
  },
  {
    icon: CalendarCheck,
    title: 'Provider Management',
    description: 'Capture and qualify inquiries, book jobs, and coordinate dispatch and follow-up with your technicians or provider network.',
    action: 'Explore the platform',
    href: '/platform',
  },
  {
    icon: Layers3,
    title: 'Complete Mango',
    description: 'Bring lead generation and job management together, with human support scoped to the work your team needs help with.',
    action: 'Explore Complete packages',
    href: '#complete-pricing',
    featured: true,
  },
] as const;

export function Solutions() {
  return (
    <Section id="solutions" spacing="sm" className="border-y border-slate-100 bg-slate-50/70">
      <div className="max-w-2xl">
        <h2 className="text-balance font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
          One platform, three ways to work with Mango
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600 sm:text-lg">
          When marketing, calls, scheduling, and dispatch live in separate tools, teams re-enter details and lose time on handoffs.
          Start with the part of your business that needs help, or connect the whole workflow.
        </p>
      </div>

      <ul className="mt-7 grid gap-4 md:grid-cols-3">
        {solutions.map((solution) => {
          const { icon: Icon, title, description, action, href } = solution;
          const featured = 'featured' in solution;
          const Action = href.startsWith('#') ? 'a' : Link;
          return (
            <li
              key={title}
              className={cn(
                'flex flex-col items-start rounded-3xl border p-6 shadow-card',
                featured ? 'border-brand-200 bg-brand-50' : 'border-slate-200/80 bg-white'
              )}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-800">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-slate-900">{title}</h3>
              <p className="mb-5 mt-2 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
              <Button variant={featured ? 'brand' : 'outline'} asChild className="min-h-11 max-w-full whitespace-normal text-left">
                <Action href={href}>
                  {action}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Action>
              </Button>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
        <Link href="/solutions" className="inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-brand-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700">
          Compare all Mango solutions
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <a href="#pricing" className="inline-flex min-h-11 items-center rounded-lg text-sm font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700">
          Just need call answering? See AI Receptionist plans
        </a>
      </div>
    </Section>
  );
}
