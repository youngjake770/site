import PageWrapper from '@/components/PageWrapper';
import { ClientCareersSection as CareersSection } from './components';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers | Open Heptagon, Inc.',
  description:
    'Explore career opportunities with Open Heptagon. Connect your skills with opportunities in technology, recruitment, and professional services.',
  alternates: {
    canonical: '/careers',
  },
  keywords: [
    'Open Heptagon Careers',
    'IT Career Opportunities',
    'Technology Jobs',
    'IT Recruitment',
    'Professional Opportunities',
  ],
  openGraph: {
    title: 'Careers | Open Heptagon, Inc.',
    description:
      'Discover career opportunities and connect with Open Heptagon.',
    url: 'https://openheptagon.com/careers',
    images: [
      {
        url: '/images/social-card.webp',
        width: 1200,
        height: 630,
        alt: 'Careers at Open Heptagon',
      },
    ],
  },
};

export default function CareersRoute() {
  return (
    <PageWrapper>
      <header className="mb-5 lg:mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-center lg:text-left">
          Careers at Open Heptagon
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto lg:mx-0 text-center lg:text-left">
          Connect your skills, discover new opportunities, and build your
          professional future with Open Heptagon.
        </p>
      </header>

      <CareersSection />
    </PageWrapper>
  );
}
