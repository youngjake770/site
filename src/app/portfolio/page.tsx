import { Metadata } from 'next';
import { CaseStudyCard } from './components';
import PageWrapper from '@/components/PageWrapper';

import { validatedCaseStudies } from '@/data/case_studies';
import { HeroComponent } from '@/components/hero/hero_component';
import { hero_component } from '@/data';

// Metadata configuration
export const metadata: Metadata = {
  title: 'Our Case Studies | openheptagon',
  description:
    "Explore our case studies showcasing successful React and Next.js projects. See how we've helped startups and enterprises transform their digital presence.",
  alternates: {
    canonical: '/portfolio',
  },
  keywords: [
    'React project case studies and development solutions and projects',
    'Mississippi-based technology and software development',
    'Websites for startups, businesses, and enterprises',
    'Web applications and software solutions for business growth',
    'Mississippi custom computer programming web development services',
    'openheptagon is a Next.js, TypeScript, and React.js ecosystem technical software engineering, responsive web design, and general technology systems consulting business in Clinton, MS near Jackson, Mississippi',
    'JavaScipt remote online computer training and education',
    'Emergency website and general technical support for businesses in the U.S.',
  ],
  openGraph: {
    title: 'Case Studies & Development Projects | openheptagon',
    description:
      'Explore our portfolio of successful React and Next.js projects for startups and enterprises.',
    url: 'https://openheptagon.com/portfolio',
    images: [
      {
        url: '/images/portfolio-social.webp',
        width: 1200,
        height: 630,
        alt: 'openheptagon Consulting Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies & Development Projects | openheptagon Consulting',
    description:
      'Explore our portfolio of successful React and Next.js projects.',
    images: ['/images/portfolio-social.webp'],
  },
  icons: {
    icon: '/logos/company-logo-transparent-preserved-line-colors.png',
    shortcut: '/logos/company-logo-transparent-preserved-line-colors.png',
  },
};

export default function PortfolioRoute() {
  return (
    <PageWrapper>
      {/* Page Header */}
      <HeroComponent
        imagesrc={hero_component.portfolio.imagesrc}
        label={hero_component.portfolio.label}
        heading={hero_component.portfolio.heading}
        description={hero_component.portfolio.description}
      />

      {/* Case Studies Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {validatedCaseStudies.map((study, index) => (
          <CaseStudyCard key={study.id} index={index} {...study} />
        ))}
      </section>
    </PageWrapper>
  );
}
