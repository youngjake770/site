'use client';

import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { benefits, features, images, partners } from '@/data';
import { Icon } from '@ui/icon';
import { Link } from '@ui/link';
import { generateBlurPlaceholder } from '@/lib/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardMediaContent,
  CardTitle,
} from '@/components/ui/card';
import { Pill } from '@/components/Pill';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const HeroSection = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const activeImage =
    lightboxIndex !== null ? images[lightboxIndex] : undefined;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null ? i : (i - 1 + images.length) % images.length
      ),
    []
  );
  const showNext = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i + 1) % images.length)),
    []
  );

  // Keyboard controls + lock page scroll while the modal is open
  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section data-testid="hero-section">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* TEXT */}
        <div>
          <h1 className="text-display font-display text-foreground max-w-lg mb-6">
            Open Possibilities.
          </h1>

          <p className="text-lg max-w-lg mb-8">
            Technology. Talent. Business Growth. Open Heptagon helps businesses
            move forward through technology consulting, software development,
            and talent solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              variant="cta"
              size="lg"
              aria-label="Get Started with Open Heptagon"
            >
              Get Started
              <Icon name="ArrowRight" className="w-4 h-4 ml-2" />
            </Link>
            <Link
              href="/portfolio"
              variant="outline"
              size="lg"
              aria-label="View Open Heptagon's Products"
            >
              View Our Products
            </Link>
          </div>
        </div>

        {/* IMAGE CAROUSEL */}
        <div className="w-full overflow-hidden rounded-xl">
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            loop
            speed={700}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true, // stops sliding while hovered
            }}
            pagination={{ clickable: true }}
            className="aspect-video w-full"
          >
            {images.map((img, index) => (
              <SwiperSlide key={img.src}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${img.alt}`}
                  className="group relative block h-full w-full cursor-pointer overflow-hidden"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />

                  {/* Hover overlay: blurs the image underneath + "Explore" */}
                  <div
                    className="absolute inset-0 flex items-center justify-center
                               bg-black/30 backdrop-blur-md opacity-0
                               transition-opacity duration-300
                               group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <span className="rounded-full border border-white/70 px-6 py-2 text-lg font-medium tracking-wide text-white">
                      Explore
                    </span>
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* LIGHTBOX */}
      {activeImage &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.alt}
          >
            <button
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/20"
            >
              ✕
            </button>

            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20"
                >
                  ‹
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20"
                >
                  ›
                </button>
              </>
            )}

            <div
              className="relative h-[85vh] w-[90vw] max-w-6xl animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export const FeaturesSection = () => (
  <section data-testid="features-section">
    <div className="w-full">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-title text-foreground mb-4">
          Business needs. Practical solutions.
        </h2>
        <p className="text-lg  max-w-3xl mx-auto">
          We bring technology services and talent solutions together to support
          business goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full">
        {features.map((feature) => (
          <Card key={feature.title} className="w-full pb-6">
            <CardHeader>
              <CardTitle>
                <div className="rounded-full w-12 h-12 bg-sky-100 dark:bg-indigo/10 flex items-center justify-center mb-4">
                  <Icon
                    name={feature.icon}
                    className="w-6 h-6 text-sky dark:text-indigo"
                  />
                </div>
                <h3 className="text-navy dark:text-body">{feature.title}</h3>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export const ShowcaseSection = () => (
  <section data-testid="showcase-section">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full">
      <div className="lg:col-span-7 w-full">
        <ValueProposition />
      </div>
      <div className="lg:col-span-5 w-full">
        <ProjectShowcase />
      </div>
    </div>
  </section>
);

export const CallToActionSection = () => (
  <section data-testid="cta-section">
    <div className="rounded-xl p-12 text-foreground relative flex flex-col justify-center items-center gap-4">
      <h2 className="text-2xl font-title mb-4">
        Ready to transform your digital presence?
      </h2>
      <p className="text-lg max-w-2xl">
        Whether you're looking to launch a new product or enhance an existing
        one, we have the expertise to help you succeed.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/contact"
          size="lg"
          variant="primary"
          aria-label='"Get Started with Open Heptagon">'
        >
          Get in Touch
        </Link>
        <Link
          href="/portfolio"
          variant="outline"
          size="lg"
          aria-label="View Open Heptagon's Case Studies"
        >
          View Our Case Studies
        </Link>
      </div>
    </div>
  </section>
);

export function ProjectShowcase() {
  return (
    <Card className="sticky top-24 w-full border-none shadow-none backdrop-blur-none bg-transparent">
      <CardHeader className="mb-4">
        <CardTitle>
          <h3 className="text-subtitle font-subtitle text-foreground mb-2">
            Our Crafted Stories
          </h3>
        </CardTitle>
        <CardDescription>
          <p className="mb-4">
            A closer look at the solutions we build and the challenges we help
            solve
          </p>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* <ImageCard
          title="Global Talent Matching"
          description="A recruitment platform connecting qualified professionals with businesses through a streamlined talent-matching process."
          image="/images/global-talent.png"
          tags={['IT Staffing', 'Technology']}
          link="/portfolio/global-talent-matching"
        /> */}
        <ImageCard
          title="Fourth Party"
          description="An innovative platform designed to simplify mediation with clarity and purpose."
          image="/case-studies/portfolio_1.png"
          tags={['React', 'Modern UI', 'CRM']}
          link="/portfolio/fourth-party"
        />
        <ImageCard
          title="Room in the Inn Memphis"
          description="A complete redesign crafted to uplift community impact through empathy and user-first design."
          image="/case-studies/portfolio_5.png"
          tags={['CMS', 'JavaScript']}
          link="/portfolio/room-in-the-inn-memphis"
        />
      </CardContent>
    </Card>
  );
}

const ImageCard = ({
  title,
  description,
  image,
  tags,
  link,
}: {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}) => {
  return (
    <Card className="overflow-hidden">
      <CardMediaContent className="h-36">
        <CardMedia
          src={image}
          alt={title}
          sizes="(max-width: 768px) 100vw, 400px"
          placeholder="blur"
          blurDataURL={generateBlurPlaceholder(400, 225)}
          loading="lazy"
        />
      </CardMediaContent>

      <CardHeader>
        <h4>{title}</h4>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-5">
        <p>{description}</p>
        {tags.map((tag) => (
          <Pill key={tag}>{tag}</Pill>
        ))}
      </CardContent>

      <CardFooter>
        <Link
          href={link}
          variant="standaloneLink"
          size="xl"
          className="flex justify-center w-full"
          aria-label={`View ${title} Project`}
        >
          See More
          <Icon name="ChevronRight" size={16} />
        </Link>
      </CardFooter>
    </Card>
  );
};

export function ValueProposition() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-title text-foreground mb-4">
          Why Open Heptagon?
        </h2>

        <p className="text-lg mb-8">
          We bring people, technology, and opportunities together to help
          businesses move forward. Our approach is built on meaningful
          connections, practical solutions, and a commitment to delivering
          value.
        </p>
      </div>

      <ul className="space-y-4">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-3">
            <Icon name="CheckCircle" className="w-5 h-5  flex-shrink-0" />
            <span className="text-body text-foreground">{benefit}</span>
          </li>
        ))}
      </ul>

      <Card>
        <CardHeader>
          <h3>Our Approach</h3>
        </CardHeader>
        <CardContent>
          <p className="text-body">
            We take a people-first, solution-driven approach to connecting
            talent, technology, and business needs. By understanding each
            client's goals, identifying the right capabilities, and building
            meaningful partnerships, we turn challenges into practical solutions
            and opportunities for growth.
          </p>
        </CardContent>
        <CardFooter>
          <Link
            href="/services"
            variant="inlineLink"
            aria-label="Discover Open Heptagon's Process"
          >
            Discover our process
          </Link>
        </CardFooter>
      </Card>

      <Card className="border-l-8 border-l-sky">
        <CardContent className="py-6 flex flex-col items-end gap-8">
          <blockquote className="text-slate-700 dark:text-slate-200 italic">
            "Open Heptagon helped us create a platform from ideation that not
            only looks great but also helped us earn our first revenue
            generating clients. Their attention to detail and commitment to our
            vision made all the difference."
          </blockquote>

          <cite
            className="flex flex-col sm:flex-row items-center gap-2 text-primary"
            aria-label="Melissa Brogdan, Co-Owner of Fourth Party"
          >
            <span className="font-medium">Melissa Brogdan</span>
            <span className="hidden sm:block">|</span>
            <span className="text-sm">Co-Owner, Fourth Party</span>
          </cite>
        </CardContent>
      </Card>

      <Card className="border-l-8 border-l-sky">
        <CardContent className="py-6 flex flex-col items-end gap-8">
          <blockquote className="text-slate-700 dark:text-slate-200 italic">
            "The collaboration at GiveCamp Memphis helped us move an important
            website project forward in a short amount of time. The team's
            dedication, technical skills, and willingness to contribute made a
            meaningful difference to our organization and its mission."
          </blockquote>

          <cite
            className="flex flex-col sm:flex-row items-center gap-2 text-primary"
            aria-label="Room in the Inn Memphis project representative"
          >
            <span className="font-medium">Lisa Anderson</span>
            <span className="hidden sm:block">|</span>
            <span className="text-sm">
              Founder & CEO, Room in the Inn - Memphis
            </span>
          </cite>
        </CardContent>
      </Card>

      <Card className="border-l-8 border-l-sky">
        <CardContent className="py-6 flex flex-col items-end gap-8">
          <blockquote className="text-slate-700 dark:text-slate-200 italic">
            "Open Heptagon supported me throughout the hiring process and helped
            me find an opportunity that matched my skills and career goals.
            Their guidance and communication made the experience smooth and
            encouraging."
          </blockquote>

          <cite
            className="flex flex-col sm:flex-row items-center gap-2 text-primary"
            aria-label="Melissa Brogdan, Co-Owner of Fourth Party"
          >
            <span className="font-medium">Michael Anderson</span>
            <span className="hidden sm:block">|</span>
            <span className="text-sm">
              Software Engineer, Everwell Medical Technologies, Inc.
            </span>
          </cite>
        </CardContent>
      </Card>
    </div>
  );
}

export const BlogHighlightSection = () => (
  <section data-testid="blog-highlight-section">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full">
      <div className="lg:col-span-5 w-full">
        <div className="sticky top-24">
          <Card>
            <CardMediaContent className="h-64 mb-6 rounded-t-lg overflow-hidden">
              <CardMedia
                src="/images/blog%20introduction.png"
                alt="blog"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                placeholder="blur"
                blurDataURL={generateBlurPlaceholder(400, 225)}
                loading="lazy"
              />
            </CardMediaContent>
            <CardHeader>
              <CardTitle>
                <h2 className="text-2xl">Technology & Business Insights</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg">
                Discover fresh perspectives on IT consulting, software
                development, digital transformation, and the technologies
                shaping modern businesses. Explore ideas and practical knowledge
                that connect technology with real business opportunities.
              </p>
            </CardContent>
            <CardFooter>
              <Link
                href="/blog"
                size="lg"
                className="inline-flex items-center w-full"
                aria-label="Explore openheptagon's Blog"
              >
                Explore Our Blog
                <Icon name="ArrowRight" className="w-4 h-4 ml-2" />
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>

      <div className="lg:col-span-7 w-full flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <ImageCard
              title="Beyond the Code"
              description="An article explaining why successful software development starts with understanding business needs, not simply writing code."
              image="/blog/blog_beyond-the-code.png"
              tags={[
                'Software Development',
                'Business Technology',
                'Digital Solutions',
                'IT Consulting',
                'Software Engineering',
              ]}
              link="/blog/beyond-the-code"
            />
          </div>
          <div>
            <ImageCard
              title="Talent Has No Borders"
              description="A compelling article about global talent, geographical barriers, and why companies should look beyond their local markets."
              image="/blog/blog_talent-without-borders.png"
              tags={[
                'Global Talent',
                'IT Recruitment',
                'Remote Work',
                'Talent Acquisition',
                'Career Opportunities',
              ]}
              link="/blog/talent-has-no-borders"
            />
          </div>
        </div>

        <Card className="border-l-8 border-l-sky">
          <CardHeader>
            <h3>Why Read Our Blog?</h3>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Icon
                  name="CheckCircle"
                  className="w-5 h-5 text-sky dark:text-indigo"
                />
                <span>
                  Learn about industry trends, technology, and career
                  opportunities
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Icon
                  name="CheckCircle"
                  className="w-5 h-5 text-sky dark:text-indigo"
                />
                <span>
                  Explore innovative solutions and approaches to real-world
                  challenges
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Icon
                  name="CheckCircle"
                  className="w-5 h-5 text-sky dark:text-indigo"
                />
                <span>
                  Make informed decisions and prepare for what's next in
                  business and technology
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);

export const PartnersSection = () => {
  // Swiper's loop needs more slides than are visible, so repeat the list
  const loopedPartners = [...partners, ...partners, ...partners];

  return (
    <section data-testid="partners-section">
      <div className="w-full">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-title text-foreground mb-4">
            Our Partners & Clients
          </h2>
          <p className="text-lg max-w-3xl mx-auto">
            We're proud to work alongside organizations that share our
            commitment to meaningful impact.
          </p>
        </div>

        <Swiper
          modules={[Autoplay]}
          loop
          slidesPerView={2}
          spaceBetween={12}
          speed={10000}
          allowTouchMove={false}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: { slidesPerView: 3, spaceBetween: 32 },
            1024: { slidesPerView: 5, spaceBetween: 40 },
          }}
          className="w-full [&_.swiper-wrapper]:!ease-linear"
        >
          {loopedPartners.map((partner, index) => {
            const logo = (
              <div className="relative h-14 w-full">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-contain grayscale opacity-60 transition duration-300 hover:grayscale-0 hover:opacity-100"
                />
              </div>
            );

            return (
              <SwiperSlide key={`${partner.name}-${index}`}>
                {partner.href ? (
                  <Link
                    href={partner.href}
                    aria-label={`View ${partner.name} project`}
                    className="block"
                  >
                    {logo}
                  </Link>
                ) : (
                  logo
                )}
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};
