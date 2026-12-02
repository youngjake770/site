import { Metadata } from 'next';
import { Suspense } from 'react';
import {
  HeroSection,
  FeaturesSection,
  ShowcaseSection,
  CallToActionSection,
  BlogHighlightSection,
  PartnersSection,
} from './components';
import Loading from './loading';
import PageWrapper from '@/components/PageWrapper';

export const metadata: Metadata = {
  metadataBase: new URL('https://openheptagon.com'),
  title: {
    default: 'Open heptagon, Inc | IT Staffing, Development Services',
    template: '%s | openheptagon',
  },
  description:
    'Transform your digital presence with high-performance web applications built using React, Next.js, and TypeScript.',
  manifest: '/manifest.json',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'openheptagon Consulting | Modern Web Development Services',
    description:
      'Transform your digital presence with high-performance web applications built using React, Next.js, and TypeScript.',
    url: 'https://openheptagon.com',
    images: [
      {
        url: '/images/home-social.webp',
        width: 1200,
        height: 630,
        alt: 'openheptagon Consulting - React Ecosystem Development Services',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'openheptagon | Modern Web Development Services',
    description:
      'Transform your digital presence with high-performance web applications.',
    images: ['/images/home-social.webp'],
  },
  icons: {
    icon: [
      {
        url: '/logos/company-logo-transparent-preserved-line-colors.png',
        sizes: '16x16',
      },
      {
        url: '/logos/company-logo-transparent-preserved-line-colors.png',
        sizes: '32x32',
      },
      {
        url: '/logos/company-logo-transparent-preserved-line-colors.png',
        sizes: '48x48',
      },
    ],
  },
};

export const revalidate = 3600; // Revalidate every hour

export default function HomePage() {
  return (
    <PageWrapper>
      <Suspense fallback={<Loading />}>
        <HeroSection />
        <FeaturesSection />
        <BlogHighlightSection />
        <ShowcaseSection />
        <CallToActionSection />
        <PartnersSection />
      </Suspense>
    </PageWrapper>
  );
}
