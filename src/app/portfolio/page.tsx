import { Metadata } from 'next';
import { caseStudies } from '@/data';
import { cn } from '@/lib/utils';
import { CaseStudyCard, PortfolioHero } from './components';
import PageWrapper from '@/components/PageWrapper';

import { ValueProposition } from '../components';
import ImageWithFallback from '@/components/image';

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
      <section className="group relative mb-16 overflow-hidden rounded-2xl">
        {/* Background image: zooms in on hover */}
        <ImageWithFallback
          src="/case-studies/portfolio.webp"
          alt="Professionals collaborating in a modern workplace"
          width={1600}
          height={700}
          priority
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Overlay: fades out on hover so the image becomes clear */}
        <div className="absolute inset-0 bg-slate-900/60 transition-opacity duration-500 group-hover:opacity-0" />

        {/* Content: fades out and drifts slightly on hover */}
        <header className="relative z-10 px-6 py-16 transition-all duration-500 sm:px-10 sm:py-20 lg:px-16 lg:py-26 group-hover:-translate-y-2 group-hover:opacity-0">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-1 w-8 rounded-full bg-indigo-400" />
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-300">
              Our Case Studies
            </span>
          </div>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Where Expertise Meets Execution.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Explore selected projects that demonstrate how technology,
            collaboration, and practical problem-solving come together. Each
            case study highlights the challenges, approaches, and solutions
            involved in turning ideas into meaningful results.
          </p>
        </header>
      </section>

      {/* Case Studies Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {caseStudies.map((study, index) => (
          <CaseStudyCard key={study.id} index={index} {...study} />
        ))}
      </section>
      {/* <section className="w-full px-0 md:px-8 lg:px-32 lg:py-8">
        <ValueProposition />
      </section> */}
    </PageWrapper>
  );
}
