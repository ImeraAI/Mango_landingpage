'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PhoneCall,
  Gauge,
  CalendarCheck,
  Check,
  ArrowRight,
  Star,
  ShieldCheck,
  Loader2,
  AlertCircle,
  ArrowLeft,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Waveform } from '@/components/mockups/Waveform';
import { BOTCHECK_FIELD, submitToWeb3Forms } from '@/lib/web3forms';
import { GROWTH_ASSESSMENT } from '@/content/growth';

const EXPECT = [
  {
    icon: PhoneCall,
    title: 'Hear Mango answer a live call',
    description: 'A real intake for your trade, booked, dispatched, and invoiced in front of you.',
  },
  {
    icon: Gauge,
    title: 'Get a custom ROI estimate',
    description: 'We’ll model the savings against your current front-desk or answering-service costs.',
  },
  {
    icon: CalendarCheck,
    title: 'A 20-minute walkthrough',
    description: 'No slides, no pressure. See exactly how it fits your operation before you decide.',
  },
];

const GROWTH_EXPECT = [
  {
    icon: MapPin,
    title: 'Define where you want to grow',
    description: 'Tell us which ZIP codes you serve and the jobs you want to book more often.',
  },
  {
    icon: TrendingUp,
    title: 'Find a package that fits',
    description: 'Discuss local search, paid campaigns, and a starting ad budget.',
  },
];

const TRADES = ['Plumbing', 'HVAC', 'Electrical', 'Fire & Safety', 'Other'];
const TEAM_SIZES = ['1–5', '6–15', '16–50', '51–200', '200+'];
const CALL_VOLUMES = [
  'Under 100 / mo',
  '100–500 / mo',
  '500–1,000 / mo',
  '1,000+ / mo',
];

type Fields = {
  name: string;
  email: string;
  company: string;
  phone: string;
  trade: string;
  teamSize: string;
  volume: string;
  goal: string;
};

const EMPTY: Fields = {
  name: '',
  email: '',
  company: '',
  phone: '',
  trade: '',
  teamSize: '',
  volume: '',
  goal: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function DemoBooking({ variant = 'demo' }: { variant?: 'demo' | 'growth' }) {
  const isGrowth = variant === 'growth';
  const [fields, setFields] = React.useState<Fields>(EMPTY);
  const [errors, setErrors] = React.useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = React.useState<'idle' | 'submitting' | 'success'>(
    'idle'
  );
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  /**
   * Two cheap spam gates that cost a real visitor nothing: a hidden input
   * only a fill-everything bot touches, and the time the form has been open.
   * A CAPTCHA would cost every human a puzzle to stop the same traffic.
   */
  const [botcheck, setBotcheck] = React.useState('');
  // Stamped on mount, not on render: this component is server-rendered too,
  // and a build-time timestamp would make every visit look hours old.
  const startedAt = React.useRef(0);
  React.useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  /**
   * Phones start with the four fields we actually validate; phone number,
   * team size, call volume and the free-text goal sit behind a toggle. Eight
   * inputs on a 390px screen reads as paperwork, and every optional one is a
   * chance to abandon. They are never hidden from sm up, where the form is
   * two columns and the whole thing fits without feeling long.
   */
  const [showOptional, setShowOptional] = React.useState(false);

  const set = (key: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSubmitError(null);
  };

  function validate() {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = 'Please enter your name.';
    if (!fields.email.trim()) next.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(fields.email))
      next.email = 'Enter a valid email address.';
    if (!fields.company.trim()) next.company = 'Please enter your company.';
    if (!fields.trade) next.trade = 'Select your trade.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    setSubmitError(null);

    const result = await submitToWeb3Forms({
      subject: `${isGrowth ? 'Growth assessment request' : 'Demo request'} — ${fields.company.trim()} (${fields.trade})`,
      fromName: isGrowth ? 'Mango growth assessment form' : 'Mango demo form',
      botcheck,
      startedAt: startedAt.current,
      fields: {
        name: fields.name,
        email: fields.email,
        company: fields.company,
        phone: fields.phone,
        trade: fields.trade,
        team_size: fields.teamSize,
        monthly_call_volume: fields.volume,
        goal: fields.goal,
        source: `mangoaiusa.com${isGrowth ? GROWTH_ASSESSMENT : '/demo'}`,
      },
    });

    if (result.ok) {
      setStatus('success');
      return;
    }
    setStatus('idle');
    setSubmitError(result.error);
  }

  return (
    <section className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-36">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.10),transparent_60%)]"
      />
      <div className="container">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="mt-6 grid gap-8 sm:mt-8 sm:gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/*
            Value column. On a phone this is the wall between the visitor and
            the form, so it thins out to a headline, one line, three titles,
            and a rating: enough to know what the demo is, short enough that
            the first input is still reachable without a long scroll. The
            supporting sentences and the testimonial return at sm.
          */}
          <div>
            <span className="eyebrow">{isGrowth ? 'Growth Engine' : 'Book a demo'}</span>
            <h1 className="mt-3 max-w-lg font-display text-[1.75rem] font-semibold leading-[1.12] tracking-tight text-slate-900 sm:mt-5 sm:text-5xl sm:leading-[1.08]">
              {isGrowth ? 'Request a growth assessment' : 'See Mango answer your calls, live.'}
            </h1>
            <p className="mt-3 max-w-lg leading-relaxed text-slate-600 sm:mt-5 sm:text-lg">
              {isGrowth
                ? 'Tell us about your trade, where you work, and the jobs you want more of.'
                : 'A 20-minute walkthrough with a real call for your trade.'}
              {!isGrowth && (
              <span className="hidden sm:inline">
                {' '}
                Answered, qualified, booked, dispatched, and invoiced. No
                slides, no commitment.
              </span>
              )}
            </p>

            <div className="mt-6 space-y-3 sm:mt-10 sm:space-y-5">
              {(isGrowth ? GROWTH_EXPECT : EXPECT).map((item) => (
                <div key={item.title} className="flex items-center gap-3 sm:items-start sm:gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-inset ring-brand-100 sm:h-11 sm:w-11 sm:rounded-2xl">
                    <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900 sm:text-base">
                      {item.title}
                    </div>
                    <div className="mt-1 hidden text-sm leading-relaxed text-slate-600 sm:block">
                      {item.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {!isGrowth && <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:mt-10 sm:p-5">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 sm:h-4 sm:w-4" />
                ))}
                <span className="ml-2 text-xs font-semibold text-slate-700 sm:text-sm">
                  4.9/5 from 500+ teams
                </span>
              </div>
              <p className="mt-3 hidden text-sm leading-relaxed text-slate-600 sm:block">
                “Every emergency is answered, booked, and dispatched while I
                sleep.”
              </p>
              <p className="mt-2 hidden text-sm font-medium text-slate-500 sm:block">
                David Chen, Owner, AquaPlumb Services
              </p>
            </div>}
          </div>

          {/* Form / success column */}
          <div className="lg:pt-2">
            <div className="relative rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lifted sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center py-8 text-center"
                  >
                    <div className="relative">
                      <span className="absolute inset-0 animate-ping rounded-full bg-brand-200/60" />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-white">
                        <Check className="h-8 w-8" />
                      </span>
                    </div>
                    <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight text-slate-900">
                      You’re on the list, {fields.name.split(' ')[0] || 'there'}.
                    </h2>
                    <p className="mt-3 max-w-sm text-slate-600">
                      Thanks for reaching out. A product specialist will email{' '}
                      <span className="font-medium text-slate-900">
                        {fields.email}
                      </span>{' '}
                      {isGrowth
                        ? 'to follow up on your growth assessment request.'
                        : 'within one business day to schedule your live demo.'}
                    </p>
                    {!isGrowth && <div className="mt-6 flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
                      <Waveform tone="brand" bars={10} className="h-4" />
                      Meanwhile, Mango never stops answering.
                    </div>}
                    <Button variant="outline" className="mt-8" asChild>
                      <Link href="/">
                        <ArrowLeft className="h-4 w-4" />
                        Back to home
                      </Link>
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -8 }}
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <h2 className="font-display text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                      Tell us about your business
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {isGrowth
                        ? 'We’ll use this to prepare for your growth assessment.'
                        : <>We’ll tailor the demo to your trade<span className="hidden sm:inline"> and call volume</span>.</>}
                    </p>

                    {/*
                      Honeypot. Hidden from sight and from assistive tech, and
                      taken out of the tab order, so the only thing that ever
                      fills it is a script walking the DOM.
                    */}
                    <input
                      type="checkbox"
                      name={BOTCHECK_FIELD}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      checked={botcheck !== ''}
                      onChange={(e) =>
                        setBotcheck(e.target.checked ? 'true' : '')
                      }
                    />

                    <div className="mt-5 grid gap-3.5 sm:mt-6 sm:gap-4 sm:grid-cols-2">
                      <Field label="Full name" required error={errors.name} className="sm:col-span-2">
                        <Input
                          value={fields.name}
                          onChange={set('name')}
                          placeholder="Jordan Rivera"
                          aria-invalid={!!errors.name}
                          autoComplete="name"
                        />
                      </Field>

                      <Field label="Work email" required error={errors.email}>
                        <Input
                          type="email"
                          value={fields.email}
                          onChange={set('email')}
                          placeholder="jordan@company.com"
                          aria-invalid={!!errors.email}
                          autoComplete="email"
                        />
                      </Field>

                      <Field label="Company" required error={errors.company}>
                        <Input
                          value={fields.company}
                          onChange={set('company')}
                          placeholder="Apex Plumbing"
                          aria-invalid={!!errors.company}
                          autoComplete="organization"
                        />
                      </Field>

                      <Field label="Trade" required error={errors.trade}>
                        <Select
                          value={fields.trade}
                          onChange={set('trade')}
                          aria-invalid={!!errors.trade}
                          required
                        >
                          <option value="" disabled>
                            Select your trade
                          </option>
                          {TRADES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </Select>
                      </Field>

                      <div
                        className={cn(
                          isGrowth || showOptional ? 'contents' : 'hidden sm:contents'
                        )}
                      >
                        {!isGrowth && <>
                        <Field label="Phone" error={errors.phone}>
                          <Input
                            type="tel"
                            value={fields.phone}
                            onChange={set('phone')}
                            placeholder="(555) 012-3456"
                            autoComplete="tel"
                          />
                        </Field>

                        <Field label="Team size">
                          <Select value={fields.teamSize} onChange={set('teamSize')}>
                            <option value="" disabled>
                              Select size
                            </option>
                            {TEAM_SIZES.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </Select>
                        </Field>

                        <Field label="Monthly call volume">
                          <Select value={fields.volume} onChange={set('volume')}>
                            <option value="" disabled>
                              Select volume
                            </option>
                            {CALL_VOLUMES.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </Select>
                        </Field>
                        </>}
                        <Field
                          label={isGrowth ? 'Which jobs and areas do you want to target?' : 'What would you like to solve?'}
                          className="sm:col-span-2"
                        >
                          <Textarea
                            value={fields.goal}
                            onChange={set('goal')}
                            placeholder={isGrowth
                              ? 'e.g. More water heater replacements in and around Raleigh.'
                              : 'e.g. We miss too many after-hours emergency calls on weekends.'}
                          />
                        </Field>
                      </div>
                    </div>

                    {isGrowth || showOptional ? null : (
                      <button
                        type="button"
                        onClick={() => setShowOptional(true)}
                        className="mt-4 text-sm font-medium text-brand-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50 sm:hidden"
                      >
                        + Add phone, team size and call volume
                      </button>
                    )}

                    {submitError ? (
                      <div
                        role="alert"
                        className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    ) : null}

                    <Button
                      type="submit"
                      variant="brand"
                      size="lg"
                      className="mt-6 w-full"
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {isGrowth ? 'Sending your request…' : 'Booking your demo…'}
                        </>
                      ) : (
                        <>
                          {isGrowth ? 'Request my assessment' : 'Book my demo'}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>

                    <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
                      <ShieldCheck className="h-3.5 w-3.5 text-brand-600" />
                      We’ll never share your information. Unsubscribe anytime.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  error,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
}) {
  const id = React.useId();
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center gap-1">
        <Label htmlFor={id}>{label}</Label>
        {required ? <span className="text-brand-600" aria-hidden="true">*</span> : null}
      </div>
      {React.cloneElement(children, {
        id,
        'aria-required': required,
        'aria-describedby': error ? errorId : undefined,
      })}
      {error ? (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-red-700">{error}</p>
      ) : null}
    </div>
  );
}
