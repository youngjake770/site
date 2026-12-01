import type { Metadata } from 'next';
import { Suspense } from 'react';

import PageWrapper from '@/components/PageWrapper';
import { ClientCareersSection, HiringProcess } from './components';
import { HeroComponent } from '@/components/hero/hero_component';
import { hero_component } from '@/data';

export const metadata: Metadata = {
  title: 'Careers | Open Heptagon, Inc.',
  description:
    'Explore professional opportunities in technology, business development, and operations with Open Heptagon.',
  alternates: {
    canonical: '/careers',
  },
  openGraph: {
    title: 'Careers | Open Heptagon, Inc.',
    description:
      'Connect your skills with professional opportunities at Open Heptagon.',
    url: 'https://openheptagon.com/careers',
    images: [
      {
        url: '/careers/careers-hero.png',
        width: 1200,
        height: 630,
        alt: 'Careers at Open Heptagon',
      },
    ],
  },
};

export default function CareersPage() {
  return (
    <PageWrapper>
      <main className="pb-20">
        <HeroComponent
          imagesrc={hero_component.careers.imagesrc}
          label={hero_component.careers.label}
          heading={hero_component.careers.heading}
          description={hero_component.careers.description}
        />

        {/* useSearchParams inside ClientCareersSection requires Suspense */}
        <Suspense fallback={null}>
          <ClientCareersSection />
        </Suspense>

        <HiringProcess />
      </main>
    </PageWrapper>
  );
}
