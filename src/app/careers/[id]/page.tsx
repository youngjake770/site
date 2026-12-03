import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import PageWrapper from '@/components/PageWrapper';
import { opportunities } from '@/data/careers';
import { Button } from '@/components/ui/button';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return opportunities.map((job) => ({ id: job.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = opportunities.find((j) => j.id === id);
  if (!job) return {};

  return {
    title: `${job.title} | Careers | Open Heptagon, Inc.`,
    description: job.overview,
    alternates: { canonical: `/careers/${job.id}` },
  };
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-9">
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">
        {title}
      </h2>
      <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function JobPage({ params }: Props) {
  const { id } = await params;
  const job = opportunities.find((j) => j.id === id);
  if (!job) notFound();

  const applyHref = `/careers?position=${encodeURIComponent(job.title)}#application`;

  return (
    <PageWrapper>
      <main className="flex flex-col gap-8 pb-20">
        <Link
          href="/careers"
          className="text-sm font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-300"
        >
          ← Back to all openings
        </Link>

        {/* Header */}
        <header className="rounded-2xl bg-slate-950 px-7 py-10 text-white sm:px-10 sm:py-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
            {job.category}
          </span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            {job.title}
          </h1>

          <p className="mt-4 text-sm text-slate-300">{job.level}</p>

          <dl className="mt-8 space-y-4 border-t border-white/15 pt-7 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wider text-indigo-300">
                Location
              </dt>
              <dd className="mt-1 text-slate-200">{job.location}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-indigo-300">
                Work type
              </dt>
              <dd className="mt-1 text-slate-200">{job.workType}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-indigo-300">
                Employment type
              </dt>
              <dd className="mt-1 text-slate-200">{job.employmentType}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-indigo-300">
                Compensation
              </dt>
              <dd className="mt-1 text-slate-200">{job.compensation}</dd>
            </div>
          </dl>

          <Link
            href={applyHref}
            className="mt-8 inline-flex items-center rounded-lg bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-400/30"
          >
            Apply for this position <span className="ml-2">→</span>
          </Link>
        </header>

        {/* Overview */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-9">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
            {job.overview}
          </p>
        </section>

        <Section title="Responsibilities" items={job.responsibilities} />
        <Section title="Requirements" items={job.requirements} />
        {(job.niceToHave?.length ?? 0) > 0 && (
          <Section title="Nice to Have" items={job.niceToHave!} />
        )}
        <Section title="Benefits" items={job.benefits} />

        {/* Application note + CTA */}
        <section className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6 dark:border-indigo-900 dark:bg-indigo-950/40 sm:p-9">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            How to apply
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-700 dark:text-slate-300 sm:text-base">
            {job.applicationNote}
          </p>
          <Link
            href={applyHref}
            className="mt-6 inline-flex items-center rounded-lg bg-indigo-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-600/20"
          >
            Apply now <span className="ml-2">→</span>
          </Link>
        </section>
      </main>
    </PageWrapper>
  );
}
