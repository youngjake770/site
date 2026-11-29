import PageWrapper from '@/components/PageWrapper';
import {
  ClientAboutSection as AboutSection,
  ClientCompanyFacts as CompanyFacts,
  ClientConnectWithUs as ConnectWithUs,
} from './client-components';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | openheptagon',
  description:
    "At openheptagon Consulting, we're transforming tech into powerful experiences. Since 2018, we've built applications that spark creativity, drive success, and empower communities.",
  alternates: {
    canonical: '/about',
  },
  keywords: [
    'About openheptagon Consulting',
    'openheptagon Consulting company information, mission, vision, values, culture, team, and expertise',
    'Mississippi-based technology and software development company',
  ],
  openGraph: {
    title: 'About Us | openheptagon',
    description:
      'Discover how openheptagon Consulting turns everyday challenges into extraordinary opportunities with tech designed for performance, accessibility, and impact.',
    url: 'https://openheptagon.com/about',
    images: [
      {
        url: '/images/social-card.webp',
        width: 1200,
        height: 630,
        alt: 'About openheptagon Consulting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About openheptagon Consulting | Trailblazing Innovation',
    description:
      'Discover how openheptagon Consulting turns everyday challenges into extraordinary opportunities with tech designed for performance, accessibility, and impact.',
    images: ['/images/social-card.webp'],
  },
};

export default function AboutRoute() {
  return (
    <PageWrapper>
      <header className="mb-5 lg:mb-8">
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-4 text-center lg:text-left">
          About Open Heptagon, Inc
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto lg:mx-0 text-center lg:text-left">
          At Open Heptagon, we connect people, opportunities, and technology to
          transform business challenges into meaningful possibilities.
        </p>
      </header>
      <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <AboutSection />
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 self-start">
          <CompanyFacts />
          <ConnectWithUs />
        </aside>
      </article>
    </PageWrapper>
  );
}
