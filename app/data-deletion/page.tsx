import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import legal from '@/content/legal.json';

export const metadata: Metadata = {
  title: 'User Data Deletion Instructions',
  description: 'How to request deletion of personal information processed by Mango.',
  alternates: { canonical: '/data-deletion' },
};

export default function Page() {
  return <LegalPage title="User Data Deletion Instructions" blocks={legal.dataDeletion} />;
}
