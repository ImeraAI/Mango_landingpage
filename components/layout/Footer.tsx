import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/primitives/Logo';
import { CONTACT } from '@/content/contact';

const COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'AI reception', href: '/platform'},
      { label: 'Scheduling', href: '/platform'},
      { label: 'Dispatch', href: '/platform'},
      { label: 'Invoicing', href: '/platform'},
      { label: 'Follow-ups', href: '/platform'},
    ],
  },
  {
    title: 'Industries',
    links: [
      { label: 'Plumbing', href: '/industries'},
      { label: 'HVAC', href: '/industries'},
      { label: 'Electrical', href: '/industries'},
      { label: 'Fire & Safety', href: '/industries'},
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Customers', href: '/customers' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Solutions', href: '/solutions' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'ROI calculator', href: '/#roi' },
      { label: 'Integrations', href: '/integrations' },
      { label: 'Blog', href: '/blog' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Security', href: '/security' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="container py-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="col-span-2 max-w-xs lg:col-span-1">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              The intelligent front office for modern field service companies.
              Every call answered, booked, and followed up, 24/7.
            </p>
            {/*
              A reachable address in the footer, on every page. An audit
              flagged that a product whose pitch is "we answer your phone" had
              no contact detail anywhere on the site; the footer is where a
              reader looks for it first, and where a crawler expects it.
            */}
            {CONTACT.supportEmail ? (
              <p className="mt-4 text-sm text-slate-600">
                <a
                  href={`mailto:${CONTACT.supportEmail}`}
                  className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:decoration-brand-500"
                >
                  {CONTACT.supportEmail}
                </a>
              </p>
            ) : null}
            <Link
              href="/demo"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
            >
              Book a demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 transition-colors hover:text-slate-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © 2026 Mango AI, Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-500">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-slate-900"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="transition-colors hover:text-slate-900"
            >
              Terms of Service
            </Link>
            <Link
              href="/data-deletion"
              className="transition-colors hover:text-slate-900"
            >
              Data Deletion
            </Link>
            <Link
              href="/status"
              className="transition-colors hover:text-slate-900"
            >
              Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
