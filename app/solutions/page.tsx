import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDownRight, ArrowRight, CalendarCheck, Check, Layers3, TrendingUp } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/primitives/Section';
import { StaticBackdrop } from '@/components/primitives/StaticBackdrop';
import { FaqList } from '@/components/sections/FaqList';
import { PricingCatalog } from '@/components/sections/PricingCatalog';
import { JsonLd } from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/button';
import { GROWTH_ASSESSMENT } from '@/content/growth';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';

const description =
  'Compare Mango Growth Engine, Provider Management, and Complete Mango for home service businesses. See what each includes, how they work together, and what they cost.';

export const metadata: Metadata = {
  title: 'Solutions for Home Service Businesses',
  description,
  alternates: { canonical: '/solutions' },
  openGraph: { title: 'Home Service Solutions · Mango', description },
};

const solutions = [
  {
    id: 'growth-engine',
    icon: TrendingUp,
    title: 'Growth Engine',
    goal: 'I need more local inquiries',
    description:
      'Build your own pipeline in the areas you serve. Choose coverage based on your services, target areas, and the types of jobs you want to win.',
    features: [
      'Improve visibility with Google Business Profile, local listings, and service pages.',
      'Run targeted Google Ads with a separate ad budget and reporting on campaign performance.',
      'Improve the landing pages and call conversion that turn interest into inquiries.',
      'Add commercial prospect research on Market Expansion and Market Leader.',
    ],
    packages: '#growth-pricing',
    action: 'Request a growth assessment',
    href: GROWTH_ASSESSMENT,
  },
  {
    id: 'provider-management',
    icon: CalendarCheck,
    title: 'Provider Management',
    goal: 'I need to organize the work I already get',
    description:
      'Give your office one place to take inquiries and keep jobs moving. Assign work to your own technicians or coordinate with your network of service providers.',
    features: [
      'Answer calls with AI, capture job details, and qualify inquiries by service area, job type, and urgency.',
      'Book eligible jobs against availability and keep the schedule organized.',
      'Dispatch work, share job details, and track technician and job status.',
      'Prepare invoices, send customer updates, and review activity in your dashboard.',
    ],
    packages: '#provider-pricing',
    action: 'See the provider platform',
    href: '/platform',
  },
  {
    id: 'complete-mango',
    icon: Layers3,
    title: 'Complete Mango',
    goal: 'I want growth and operations together',
    description:
      'Pair a Growth Engine package with Provider Management. Set up the campaigns, intake rules, and dispatch handoffs together so new demand can move into the right job workflow.',
    features: [
      'Pair Local Presence with Core, Local Growth with Pro, Market Expansion with Scale, or Market Leader with Mango Complete.',
      'Get 10% off the platform subscription. Bundle totals include the stated advertising budget.',
      'Get 2, 5, 10, or 20 hours of human support per month, depending on the bundle.',
      'Agree on the scope of human support and how your team handles handoffs during onboarding.',
    ],
    packages: '#complete-pricing',
    action: 'Talk about a bundle',
    href: '/contact',
  },
] as const;

const workflow = [
  { title: 'Attract', detail: 'Reach local customers through search, service pages, and targeted campaigns.' },
  { title: 'Capture', detail: 'Record the customer’s details and what they need when they get in touch.' },
  { title: 'Qualify', detail: 'Check service area, job type, urgency, and business rules.' },
  { title: 'Book and dispatch', detail: 'Schedule eligible jobs and send the details to the assigned technician or provider.' },
  { title: 'Close the job', detail: 'Track completion, prepare the invoice, and follow up with the customer.' },
] as const;

const questions = [
  {
    q: 'Can I start with one solution?',
    a: 'Yes. Choose Growth Engine for lead generation, Provider Management for day-to-day operations, or Complete Mango for both. If you mainly need AI to answer calls, the standalone AI Receptionist plans are listed separately in the pricing comparison.',
  },
  {
    q: 'Who performs the service work?',
    a: 'Your business assigns jobs to its own technicians or the providers it works with. Your team manages the field work and is responsible for delivering the service.',
  },
  {
    q: 'What does the Growth Engine budget cover?',
    a: 'The monthly total combines Mango’s service fee with the stated advertising budget. Prospect research counts describe the size of the research allowance. Campaigns and prospect research do not guarantee leads or booked jobs.',
  },
  {
    q: 'What should I bring to the first conversation?',
    a: 'Bring your trade, target service areas, typical jobs, and the size of your crew or provider network. If you already run campaigns or use scheduling tools, tell us where handoffs break down so we can scope the right setup.',
  },
] as const;

export default function SolutionsPage() {
  return (
    <>
      <JsonLd id="ld-faq" schema={faqSchema('/solutions', questions)} />
      <JsonLd id="ld-breadcrumb" schema={breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Solutions', path: '/solutions' },
      ])} />
      <Header />
      <main className="overflow-x-clip bg-white pt-[68px]">
        <section className="relative border-b border-brand-100 bg-brand-50/40">
          <StaticBackdrop />
          <div className="container relative grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <p className="eyebrow">Mango solutions</p>
              <h1 className="mt-4 max-w-2xl text-balance font-display text-[2.65rem] font-semibold leading-[1.05] tracking-tightest text-slate-950 sm:text-6xl">
                Win the right work. <span className="text-gradient-brand">Run it from one place.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                When ads, calls, and dispatch sit in separate tools, your team has to pass the same job details around.
                Mango connects those handoffs for businesses that run their own crews or coordinate local providers.
              </p>
              <Button asChild size="lg" variant="brand" className="mt-7">
                <a href="#pricing">Compare plans and pricing <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
              </Button>
            </div>

            <nav aria-label="Choose a solution" className="rounded-[2rem] border border-brand-800 bg-brand-950 p-5 shadow-glow sm:p-7">
              <h2 className="px-1 font-display text-xl font-semibold text-white">What do you need help with?</h2>
              <ul className="mt-4 space-y-2">
                {solutions.map(({ id, icon: Icon, title, goal }) => (
                  <li key={id}>
                    <a href={`#${id}`} className="group flex min-h-16 items-center gap-3 rounded-2xl border border-brand-700 bg-brand-900 px-3 py-3 transition-colors hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-200 sm:px-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-900">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold leading-snug text-white">{goal}</span>
                        <span className="mt-0.5 block text-sm text-brand-100">{title}</span>
                      </span>
                      <ArrowDownRight className="h-4 w-4 shrink-0 text-brand-200" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <Section spacing="sm">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            One platform, three ways to work with Mango
          </h2>
          <div className="mt-7 space-y-4">
            {solutions.map(({ id, title, icon: Icon, description: summary, features, packages, action, href }) => (
              <section key={id} id={id} aria-labelledby={`${id}-heading`} className="grid gap-5 rounded-3xl border border-brand-100 bg-white p-5 shadow-card sm:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 id={`${id}-heading`} className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900">{title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-slate-600">{summary}</p>
                </div>
                <div>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Button asChild variant="brand" className="h-auto min-h-11 whitespace-normal py-2">
                      <a href={packages}>Compare {title} packages <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
                    </Button>
                    <Button asChild variant="outline" className="min-h-11 whitespace-normal">
                      <Link href={href}>{action}</Link>
                    </Button>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </Section>

        <Section spacing="sm" className="border-y border-brand-100 bg-brand-50/60">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            From the first search to the finished job
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
            Growth Engine helps customers find you. Provider Management handles what happens after they reach out. Complete Mango connects both.
          </p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {workflow.map(({ title, detail }, index) => (
              <li key={title} className="rounded-2xl border border-brand-100 bg-white p-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-900">{index + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{detail}</p>
              </li>
            ))}
          </ol>
        </Section>

        <PricingCatalog />

        <Section id="faq" spacing="sm" containerClassName="max-w-3xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Before you choose a plan
          </h2>
          <div className="mt-5 rounded-2xl border border-slate-200 px-4 sm:px-6">
            <FaqList faqs={questions} />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild variant="brand" size="lg"><Link href="/demo">Book a demo <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline" size="lg"><Link href={GROWTH_ASSESSMENT}>Request a growth assessment</Link></Button>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
