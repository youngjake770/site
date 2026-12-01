import { Metadata } from 'next';
import { ServicesMainContent, ServicesSidebar } from './components';
import PageWrapper from '@/components/PageWrapper';
import ImageWithFallback from '@/components/image';
import { HeroComponent } from '@/components/hero/hero_component';
import { hero_component } from '@/data';

export const metadata: Metadata = {
  title: 'Our Services | openheptagon',
  description:
    'Specialized React ecosystem services including front-end development, performance optimization, UI/UX implementation, and technical consulting for startups and enterprises.',
  alternates: {
    canonical: '/services',
  },
  keywords: [
    'Mississippi custom computer programming web development services',
    'openheptagon is a Next.js, TypeScript, and React.js ecosystem technical software engineering, responsive web design, and general technology systems consulting business in Clinton, MS near Jackson, Mississippi',
    'JavaScipt remote online computer training and education',
    'Emergency website and general technical support for businesses in the U.S.',
  ],
  openGraph: {
    title: 'Hire Us | openheptagon',
    description:
      'From front-end development to performance optimization, we offer specialized React ecosystem services for modern web applications.',
    url: 'https://openheptagon.com/services',
    images: [
      {
        url: '/images/services-social.webp',
        width: 1200,
        height: 630,
        alt: 'React & Next.js Development Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Us for Your React & Next.js Needs | openheptagon',
    description:
      'Specialized React ecosystem services for modern web applications.',
    images: ['/images/services-social.webp'],
  },
};

export const revalidate = 3600; // Revalidate every hour

export default function ServicesRoute() {
  return (
    <PageWrapper>
      <HeroComponent
        imagesrc={hero_component.services.imagesrc}
        label={hero_component.services.label}
        heading={hero_component.services.heading}
        description={hero_component.services.description}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <ServicesMainContent />
        <ServicesSidebar />
      </div>
    </PageWrapper>
  );
}
