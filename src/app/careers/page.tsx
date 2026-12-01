import type { Metadata } from 'next';
import { Suspense } from 'react';

import PageWrapper from '@/components/PageWrapper';
import ImageWithFallback from '@/components/image';
import { ClientCareersSection, HiringProcess } from './components';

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
        <section className="group relative mb-16 overflow-hidden rounded-2xl">
          {/* Background image: zooms in on hover */}
          <ImageWithFallback
            src="/careers/career.png"
            alt="Professionals collaborating in a modern workplace"
            width={1600}
            height={700}
            priority
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          {/* Overlay: fades out on hover so the image becomes clear */}
          <div className="absolute inset-0 bg-slate-900/60 transition-opacity duration-500 group-hover:opacity-0" />

          {/* Content: fades out and drifts slightly on hover */}
          <header className="relative z-10 px-6 py-16 transition-all duration-500 sm:px-10 sm:py-24 lg:px-16 lg:py-32 group-hover:-translate-y-2 group-hover:opacity-0">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-1 w-8 rounded-full bg-indigo-400" />
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-300">
                Join Our Network
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build your next opportunity with us.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
              We connect professionals with meaningful opportunities across
              technology, business development, and operations. Explore our
              openings and take the next step in your professional journey.
            </p>
          </header>
        </section>

        {/* useSearchParams inside ClientCareersSection requires Suspense */}
        <Suspense fallback={null}>
          <ClientCareersSection />
        </Suspense>

        <HiringProcess />
      </main>
    </PageWrapper>
  );
}
