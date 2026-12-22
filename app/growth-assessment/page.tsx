import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { DemoBooking } from '@/components/sections/DemoBooking';
import { StaticBackdrop } from '@/components/primitives/StaticBackdrop';
import { GROWTH_ASSESSMENT } from '@/content/growth';

export const metadata: Metadata = {
  title: 'Request a Growth Assessment',
  description: 'Talk to Mango about your trade, service area, and the home service jobs you want to win.',
  alternates: { canonical: GROWTH_ASSESSMENT },
};

export default function GrowthAssessmentPage() {
  return (
    <>
      <Header />
      <main className="relative overflow-x-hidden bg-white">
        <StaticBackdrop />
        <div className="relative">
          <DemoBooking variant="growth" />
        </div>
      </main>
      <Footer />
    </>
  );
}
