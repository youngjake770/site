'use client';

import { useRef, useState, type FormEvent, type FocusEvent } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { Icon } from '@/components/ui/icon';
import { opportunities } from '@/data/careers';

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

type FieldName =
  | 'fullName'
  | 'email'
  | 'phone'
  | 'location'
  | 'position'
  | 'linkedin'
  | 'resume';

type FieldErrors = Partial<Record<FieldName, string>>;

const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const ALLOWED_RESUME_EXTENSIONS = ['pdf', 'doc', 'docx'];

const inputClass =
  'mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4';

const labelClass = 'block text-sm font-semibold text-slate-800';

const errorClass = 'mt-1.5 text-xs font-medium text-red-600';

function validateField(
  name: FieldName,
  value: string,
  file?: File | null
): string {
  const trimmed = value.trim();

  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2)
        return 'Your name must contain at least 2 characters.';
      if (trimmed.length > 150)
        return 'Your name cannot exceed 150 characters.';
      return '';

    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (trimmed.length > 254) return 'Your email address is too long.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed))
        return 'Please enter a valid email address.';
      return '';

    case 'phone': {
      if (!trimmed) return 'Please enter your phone number.';
      const digits = trimmed.replace(/\D/g, '');
      if (
        !/^[+()\d\s.-]+$/.test(trimmed) ||
        digits.length < 7 ||
        digits.length > 15
      )
        return 'Please enter a valid phone number, including your country code.';
      return '';
    }

    case 'location':
      if (!trimmed) return 'Please enter your city and country.';
      if (trimmed.length > 150)
        return 'Your location cannot exceed 150 characters.';
      return '';

    case 'position':
      if (!trimmed) return 'Please select a position.';
      if (trimmed.length > 150) return 'The selected position is too long.';
      return '';

    case 'linkedin':
      if (!trimmed) return '';
      if (
        trimmed.length > 500 ||
        !/^https:\/\/(www\.)?linkedin\.com\/(in|pub)\/[^/]+\/?$/i.test(trimmed)
      ) {
        return 'Please enter a valid LinkedIn profile URL.';
      }
      return '';

    case 'resume':
      if (!file || file.size === 0) return '';
      if (file.size > MAX_RESUME_SIZE)
        return 'Your resume must be 5 MB or smaller.';

      const extension = file.name.split('.').pop()?.toLowerCase() || '';
      if (!ALLOWED_RESUME_EXTENSIONS.includes(extension))
        return 'Please upload your resume as a PDF, DOC, or DOCX file.';

      return '';

    default:
      return '';
  }
}

export default function ApplicationForm({
  selectedPosition,
  onPositionChange,
}: ApplicationFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [privacyError, setPrivacyError] = useState('');
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [token, setToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileInstance>(null);

  function updateFieldError(
    name: FieldName,
    value: string,
    file?: File | null
  ) {
    const error = validateField(name, value, file);

    setErrors((current) => ({
      ...current,
      [name]: error || undefined,
    }));

    return error;
  }

  function handleBlur(event: FocusEvent<HTMLFormElement>) {
    const target = event.target;

    if (
      !(
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement
      )
    ) {
      return;
    }

    if (!target.name) return;

    const name = target.name as FieldName;

    if (name === 'resume') {
      const file = (target as HTMLInputElement).files?.[0] ?? null;
      updateFieldError(name, '', file);
      return;
    }

    if (
      [
        'fullName',
        'email',
        'phone',
        'location',
        'position',
        'linkedin',
      ].includes(name)
    ) {
      const value = name === 'position' ? selectedPosition : target.value;

      updateFieldError(name, value);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const resume = formData.get('resume');

    const values = {
      fullName: String(formData.get('fullName') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      location: String(formData.get('location') || ''),
      position: selectedPosition,
      linkedin: String(formData.get('linkedin') || ''),
    };

    const nextErrors: FieldErrors = {
      fullName: validateField('fullName', values.fullName),
      email: validateField('email', values.email),
      phone: validateField('phone', values.phone),
      location: validateField('location', values.location),
      position: validateField('position', values.position),
      linkedin: validateField('linkedin', values.linkedin),
      resume: validateField(
        'resume',
        '',
        resume instanceof File ? resume : null
      ),
    };

    setErrors(nextErrors);

    const firstInvalidField = (Object.keys(nextErrors) as FieldName[]).find(
      (field) => Boolean(nextErrors[field])
    );

    if (firstInvalidField) {
      form.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)?.focus();
      return;
    }

    if (!token) {
      setSuccess(false);
      setMessage('Please complete the captcha and try again.');
      return;
    }

    // Ensure the selected position and captcha token are included in the request.

    setSubmitting(true);
    setMessage('');
    setSuccess(false);

    formData.set('position', values.position);
    formData.set('token', token);

    const privacyConsent = formData.get('privacyConsent') === 'accepted';

    if (!privacyConsent) {
      setPrivacyError('Please accept the Privacy Policy to continue.');
      return;
    }

    setPrivacyError('');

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
          'The application service is temporarily unavailable. Please try again later.'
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
      setErrors({});
    } catch (error) {
      setSuccess(false);
      setMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
      turnstileRef.current?.reset();
      setToken(null);
    }
  }

  function fieldClass(name: FieldName) {
    return `${inputClass} ${
      errors[name]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10'
        : 'border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/10'
    }`;
  }

  return (
    <section id="application" className="flex scroll-mt-24 flex-col gap-8">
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

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-9 sm:py-11">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900">
              Application Form
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Fields marked with an asterisk (*) are required.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            onBlur={handleBlur}
            noValidate
            className="space-y-7"
          >
            {/* Honeypot field for basic spam protection */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px overflow-hidden"
            >
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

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
                    className={fieldClass('fullName')}
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Your full name"
                    autoComplete="name"
                    maxLength={150}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'fullName-error' : undefined
                    }
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className={errorClass}>
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="email">
                    Email Address *
                  </label>
                  <input
                    className={fieldClass('email')}
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={254}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className={errorClass}>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="phone">
                    Phone Number *
                  </label>
                  <input
                    className={fieldClass('phone')}
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 555 123 4567"
                    autoComplete="tel"
                    maxLength={50}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className={errorClass}>
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="location">
                    Location *
                  </label>
                  <input
                    className={fieldClass('location')}
                    id="location"
                    name="location"
                    type="text"
                    placeholder="City, Country"
                    autoComplete="address-level2"
                    maxLength={150}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={
                      errors.location ? 'location-error' : undefined
                    }
                  />
                  {errors.location && (
                    <p id="location-error" className={errorClass}>
                      {errors.location}
                    </p>
                  )}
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
                    className={fieldClass('position')}
                    id="position"
                    name="position"
                    value={selectedPosition}
                    onChange={(event) => {
                      onPositionChange(event.target.value);
                      if (errors.position) {
                        updateFieldError('position', event.target.value);
                      }
                    }}
                    aria-invalid={Boolean(errors.position)}
                    aria-describedby={
                      errors.position ? 'position-error' : undefined
                    }
                  >
                    <option value="">Select a position</option>

                    {opportunities.map((job) => (
                      <option key={job.id} value={job.title}>
                        {job.title}
                      </option>
                    ))}

                    <option value="General Application">
                      General Application
                    </option>
                  </select>
                  {errors.position && (
                    <p id="position-error" className={errorClass}>
                      {errors.position}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="linkedin">
                    LinkedIn Profile
                    <span className="ml-2 font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>
                  <input
                    className={fieldClass('linkedin')}
                    id="linkedin"
                    name="linkedin"
                    type="url"
                    placeholder="https://www.linkedin.com/in/your-profile"
                    maxLength={500}
                    aria-invalid={Boolean(errors.linkedin)}
                    aria-describedby={
                      errors.linkedin ? 'linkedin-error' : undefined
                    }
                  />
                  {errors.linkedin && (
                    <p id="linkedin-error" className={errorClass}>
                      {errors.linkedin}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="resume">
                    Resume
                    <span className="ml-2 font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>

                  <div
                    className={`mt-2 rounded-xl border border-dashed p-5 transition ${
                      errors.resume
                        ? 'border-red-400 bg-red-50'
                        : 'border-slate-300 bg-slate-50 hover:border-indigo-400'
                    }`}
                  >
                    <input
                      id="resume"
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                      aria-invalid={Boolean(errors.resume)}
                      aria-describedby={
                        errors.resume ? 'resume-error' : 'resume-help'
                      }
                    />
                    <p id="resume-help" className="mt-3 text-xs text-slate-500">
                      Accepted formats: PDF, DOC, DOCX. Maximum size: 5 MB.
                    </p>
                    {errors.resume && (
                      <p id="resume-error" className={errorClass}>
                        {errors.resume}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {message && (
              <div
                role={success ? 'status' : 'alert'}
                aria-live="polite"
                className={`rounded-lg border px-4 py-3 text-sm leading-6 ${
                  success
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-red-200 bg-red-50 text-red-700'
                }`}
              >
                {message}
              </div>
            )}

            <div className="border-t border-slate-100 pt-6">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="privacyConsent"
                  value="accepted"
                  required
                  onChange={(event) => {
                    setPrivacyError(
                      event.target.checked
                        ? ''
                        : 'Please accept the Privacy Policy to continue.'
                    );
                  }}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600"
                />

                <span className="text-sm leading-6 text-slate-600">
                  I have read and agree to the{' '}
                  <a
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-indigo-700 underline hover:text-indigo-900"
                  >
                    Privacy Policy
                  </a>
                  . I understand how Open Heptagon collects and uses my
                  application information.
                  <span className="text-red-600"> *</span>
                </span>
              </label>

              {privacyError && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {privacyError}
                </p>
              )}
            </div>

            <div className="border-t border-slate-100 pt-6">
              <button
                type="submit"
                disabled={submitting || !token}
                className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-4 focus:ring-indigo-600/20 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-52"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
                {!submitting && <Icon name="Send" className="ml-2" size={20} />}
              </button>

              <Turnstile
                ref={turnstileRef}
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                onSuccess={setToken}
                onExpire={() => setToken(null)}
                onError={() => setToken(null)}
                options={{ theme: 'light' }}
              />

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
