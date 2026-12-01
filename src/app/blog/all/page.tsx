import { getAllPosts } from '../utils';
import PageWrapper from '@/components/PageWrapper';
import { Suspense } from 'react';
import { Shimmer } from '@ui/shimmer';

import { BlogLibraryCard } from './components';
import ImageWithFallback from '@/components/image';
import { HeroComponent } from '@/components/hero/hero_component';
import { hero_component } from '@/data';

export const metadata = {
  title: 'Blog Library | Open Heptagon, Inc',
  description:
    'Explore our blog library for insights on React, Next.js, and TypeScript development.',
  alternates: {
    canonical: '/blog/all',
  },
  keywords: [
    'Blog library on React, Next.js, and TypeScript development',
    'Open Heptagon Consulting articles and tutorials',
    'Website development insights and best practices',
    'JavaScript and TypeScript programming blog',
  ],
  openGraph: {
    title: 'Blog Library | Open Heptagon, Inc',
    description:
      'Explore our blog library for insights on React, Next.js, and TypeScript development.',
    url: 'https://openheptagon.com/blog/all',
    images: [
      {
        url: '/images/blog-social.webp',
        width: 1200,
        height: 630,
        alt: 'openheptagon Blog Library',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog Library | Open Heptagon, Inc Consulting',
    description:
      'Explore our blog library for insights on React, Next.js, and TypeScript development.',
    images: ['/images/blog-social.webp'],
  },
};

export default function BlogPost() {
  const allPosts = getAllPosts();

  return (
    <PageWrapper>
      <HeroComponent
        imagesrc={hero_component['blog-library'].imagesrc}
        label={hero_component['blog-library'].label}
        heading={hero_component['blog-library'].heading}
        description={hero_component['blog-library'].description}
      />
      <section className="flex flex-col gap-8">
        <p className="text-lg">
          Explore our collection of blog posts, tutorials, and articles.
        </p>

        <section className="relative isolate overflow-hidden rounded-3xl">
          {/* Blog grid */}
          <ul className="relative z-10 grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3 sm:p-6 lg:p-8">
            <Suspense fallback={<Shimmer width="full" height={100} />}>
              {allPosts.map((post) => (
                <li key={post.slug}>
                  <BlogLibraryCard {...post} />
                </li>
              ))}
            </Suspense>
          </ul>
        </section>
      </section>
    </PageWrapper>
  );
}
