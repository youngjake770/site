'use client';

import { Icon } from '@/components/ui/icon';
import { opportunities } from '@/data/careers';
import { SendIcon } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface ApplicationResponse {
  success?: boolean;
  error?: string;
}

interface Opportunity {
  id: string;
  title: string;
}

interface ApplicationFormProps {
  selectedPosition: string;
  onPositionChange: (position: string) => void;
  opportunities: Opportunity[];
}

const inputClass =
  'mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10';

const labelClass = 'block text-sm font-semibold text-slate-800';

export default function ApplicationForm({
  selectedPosition,
  onPositionChange,
}: ApplicationFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const resume = formData.get('resume');

    if (resume instanceof File && resume.size > 5 * 1024 * 1024) {
      setSuccess(false);
      setMessage('Your resume must be 5 MB or smaller.');
      return;
    }

    setSubmitting(true);
    setMessage('');
    setSuccess(false);

    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        body: formData,
      });

      const responseText = await response.text();

      let result: ApplicationResponse;

      try {
        result = JSON.parse(responseText) as ApplicationResponse;
      } catch {
        console.error('Server returned non-JSON:', responseText);

        throw new Error(
          'The application service is unavailable. Please try again later.'
        );
      }

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || 'Unable to submit your application. Please try again.'
        );
      }

      setSuccess(true);
      setMessage(
        'Your application has been submitted successfully. Thank you for your interest in Open Heptagon!'
      );

      form.reset();
      onPositionChange('');
    } catch (error) {
      setSuccess(false);
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="application" className="flex scroll-mt-24 flex-col gap-8">
      {/* 1. "Let's get to know you" block */}
      <div className="rounded-2xl bg-slate-950 px-7 py-9 text-white shadow-sm sm:px-9 sm:py-11">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
          Take the next step
        </span>

        <h2 className="mt-4 text-3xl font-bold tracking-tight">
          Let's get to know you.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
          Tell us about your experience and the opportunity you're interested
          in. Our team will review your application and contact you if there's a
          suitable match.
        </p>

        <div className="mt-10 border-t border-white/15 pt-7">
          <p className="text-sm font-semibold text-white">Before you submit</p>

          <ul className="mt-4 grid gap-4 text-sm leading-6 text-slate-300 sm:grid-cols-3">
            <li className="flex gap-3">
              <span className="text-indigo-300">01</span>
              Complete your contact information.
            </li>
            <li className="flex gap-3">
              <span className="text-indigo-300">02</span>
              Select the position you're interested in.
            </li>
            <li className="flex gap-3">
              <span className="text-indigo-300">03</span>
              Add your LinkedIn profile or resume if available.
            </li>
          </ul>
        </div>

        {/* 2. Application form block */}
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-9 sm:py-11">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900">
              Application Form
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Fields marked with an asterisk (*) are required.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <h4 className="mb-5 border-b border-slate-100 pb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
                Contact Information
              </h4>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="fullName">
                    Full Name *
                  </label>
                  <input
                    className={inputClass}
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Your full name"
                    autoComplete="name"
                    maxLength={150}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="email">
                    Email Address *
                  </label>
                  <input
                    className={inputClass}
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="phone">
                    Phone Number *
                  </label>
                  <input
                    className={inputClass}
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Your phone number"
                    autoComplete="tel"
                    maxLength={50}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="location">
                    Location *
                  </label>
                  <input
                    className={inputClass}
                    id="location"
                    name="location"
                    type="text"
                    placeholder="City, Country"
                    autoComplete="address-level2"
                    maxLength={150}
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-5 border-b border-slate-100 pb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
                Position & Professional Details
              </h4>

              <div className="space-y-5">
                <div>
                  <label className={labelClass} htmlFor="position">
                    Position Applied For *
                  </label>
                  <select
                    className={inputClass}
                    id="position"
                    name="position"
                    value={selectedPosition}
                    onChange={(event) => onPositionChange(event.target.value)}
                    required
                  >
                    <option value="" disabled>
                      Select a position
                    </option>

                    {opportunities.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}

                    <option value="General Application">
                      General Application
                    </option>
                  </select>
                </div>

                <div>
                  <label className={labelClass} htmlFor="linkedin">
                    LinkedIn Profile
                    <span className="ml-2 font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>
                  <input
                    className={inputClass}
                    id="linkedin"
                    name="linkedin"
                    type="url"
                    placeholder="https://www.linkedin.com/in/your-profile"
                  />
                </div>

                <div>
                  <label className={labelClass} htmlFor="resume">
                    Resume
                    <span className="ml-2 font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>

                  <div className="mt-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 transition hover:border-indigo-400">
                    <input
                      id="resume"
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                    <p className="mt-3 text-xs text-slate-500">
                      Accepted formats: PDF, DOC, DOCX. Maximum size: 5 MB.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {message && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-lg px-4 py-3 text-sm leading-6 ${
                  success
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'bg-red-50 text-red-700'
                }`}
              >
                {message}
              </div>
            )}

            <div className="border-t border-slate-100 pt-6">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-600/20 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-52"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
                {!submitting && <Icon name="Send" className="ml-2" size={20} />}
              </button>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Your information will be used to review your application and
                contact you regarding relevant opportunities.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
