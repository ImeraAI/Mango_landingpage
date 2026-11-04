import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import legal from '@/content/legal.json';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms governing access to and use of the Mango AI receptionist service.',
  alternates: { canonical: '/terms-of-service' },
};

export default function Page() {
  return <LegalPage title="Terms of Service" blocks={legal.terms} />;
}
