'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import ApplicationForm from './ApplicationForm';
import { opportunities, hiringStages } from '@/data/careers';
import { Icon } from '@/components/ui/icon';

export function ClientCareersSection() {
  const formRef = useRef<HTMLDivElement | null>(null);
  const [selectedPosition, setSelectedPosition] = useState('');
  const searchParams = useSearchParams();

  // Arriving from a job page: /careers?position=Talent%20Partner#application
  useEffect(() => {
    const position = searchParams.get('position');
    if (!position) return;

    setSelectedPosition(position);

    // Wait one frame so the form has rendered before scrolling to it
    const frame = requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    return () => cancelAnimationFrame(frame);
  }, [searchParams]);

  function handleApply(position: string) {
    setSelectedPosition(position);

    formRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  return (
    <div className="space-y-20">
      <section aria-labelledby="opportunities-heading">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">
            Find Your Opportunity
          </p>

          <h2
            id="opportunities-heading"
            className="mt-2 text-2xl font-bold dark:text-slate-300 dark:text-white sm:text-3xl"
          >
            Current Opportunities
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
            Explore opportunities across business, technology, operations, and
            recruitment.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {opportunities.map((job) => (
            <article
              key={job.id}
              className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="flex flex-wrap gap-2">
                <Icon
                  name={job.icon}
                  className="w-6 h-6 text-indigo dark:text-sky"
                  size={32}
                />

                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {job.category}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {job.level}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold dark:text-slate-300 dark:text-white">
                {job.title}
              </h3>

              {/* Your data uses "overview". If some jobs use "description", swap this field. */}
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300">
                {job.overview}
              </p>

              <div className="mt-6 space-y-2 border-t border-slate-100 pt-5 text-sm dark:border-slate-700">
                <p className="text-slate-600 dark:text-slate-300">
                  <strong className="dark:text-slate-300 dark:text-white">
                    Location:
                  </strong>{' '}
                  {job.location}
                </p>

                <p className="text-slate-600 dark:text-slate-300">
                  <strong className="dark:text-slate-300 dark:text-white">
                    Work arrangement:
                  </strong>{' '}
                  {job.workType}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleApply(job.title)}
                  className="inline-flex w-fit items-center gap-2 border-b border-indigo-600 pb-1 text-sm font-semibold text-indigo-700 hover:gap-3 dark:text-indigo-300"
                >
                  Apply for this position →
                </button>

                <Link
                  href={`/careers/${job.id}`}
                  className="inline-flex items-center text-sm font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-300"
                >
                  Show full job description <span className="ml-2">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Plain div (not a section): ApplicationForm already renders <section id="application"> */}
      <div ref={formRef} className="scroll-mt-24">
        <ApplicationForm
          selectedPosition={selectedPosition}
          onPositionChange={setSelectedPosition}
          opportunities={opportunities}
        />
      </div>
    </div>
  );
}

export function HiringProcess() {
  return (
    <section className="mt-20">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">
          What to Expect
        </p>

        <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Our Hiring Process
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          A straightforward process to help us understand your experience and
          explore the right opportunity together.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {hiringStages.map((stage) => (
          <article
            key={stage.number}
            className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
          >
            <span className="text-sm font-bold text-indigo-600">
              {stage.number}
            </span>

            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
              {stage.title}
            </h3>

            <p className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-300">
              {stage.duration}
            </p>

            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {stage.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
