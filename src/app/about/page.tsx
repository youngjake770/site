import PageWrapper from '@/components/PageWrapper';
import {
  ClientAboutSection as AboutSection,
  ClientCompanyFacts as CompanyFacts,
  ClientConnectWithUs as ConnectWithUs,
} from './client-components';
import { Metadata } from 'next';
import ImageWithFallback from '@/components/image';
import { HeroComponent } from '@/components/hero/hero_component';
import { hero_component } from '@/data';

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
      <HeroComponent
        imagesrc={hero_component.about.imagesrc}
        label={hero_component.about.label}
        heading={hero_component.about.heading}
        description={hero_component.about.description}
      />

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
