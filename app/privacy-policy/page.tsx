import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import legal from '@/content/legal.json';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Imeraai collects, uses, stores, and protects information in connection with Mango.',
  alternates: { canonical: '/privacy-policy' },
};

export default function Page() {
  return <LegalPage title="Privacy Policy" blocks={legal.privacy} />;
}
