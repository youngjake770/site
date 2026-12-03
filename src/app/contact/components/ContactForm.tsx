'use client';

import { useRef, useState } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import { Button } from '@ui/button';
import { Link } from '@ui/link';
import { Icon } from '@ui/icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, ValidationError } from './FormField';

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const subjects = [
  'IT Staffing & Talent Solutions',
  'IT Consulting & Technology',
  'Business Partnership',
  'Software Development',
  'General Inquiry',
] as const;

// Zod v4 syntax. If you are on Zod v3, see the notes below the file.
export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Please enter your full name.')
    .max(100, 'Name must be less than 100 characters.')
    .refine(
      (value) => value.split(/\s+/).filter(Boolean).length >= 2,
      'Please enter both your first and last name.'
    ),

  email: z
    .string()
    .trim()
    .min(1, 'Email address is required.')
    .max(254, 'Email address is too long.')
    .email('Please enter a valid email address.'),

  company: z
    .string()
    .trim()
    .max(150, 'Company name must be less than 150 characters.')
    .optional(),

  subject: z.enum(subjects, {
    errorMap: () => ({ message: 'Please select a subject.' }),
  }),

  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(5000, 'Message cannot exceed 5,000 characters.'),

  privacy: z
    .boolean()
    .refine(
      (value) => value === true,
      'Please agree to our privacy policy and terms.'
    ),
});

type FormValues = z.infer<typeof contactFormSchema>;

type ContactApiResponse = { error?: string } | null;

export default function ContactForm() {
  const [isSent, setIsSent] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileInstance | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
    setError,
    clearErrors,
  } = useForm<FormValues>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange', // was 'onBlur'
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      company: '',
      subject: undefined,
      message: '',
      privacy: false,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    clearErrors('root.server');

    if (!token) {
      setError('root.server', {
        type: 'manual',
        message: 'Please complete the security verification.',
      });
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, token }),
      });

      const result = (await response
        .json()
        .catch(() => null)) as ContactApiResponse;

      if (!response.ok) {
        setError('root.server', {
          type: 'server',
          message:
            result?.error || 'Unable to send your message. Please try again.',
        });
        return;
      }

      setIsSent(true);
      reset();
    } catch {
      setError('root.server', {
        type: 'server',
        message: 'A network error occurred. Please try again.',
      });
    } finally {
      // Turnstile tokens are single-use, so always reset after an attempt.
      turnstileRef.current?.reset();
      setToken(null);
    }
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle>
          <h2 className="tracking-tight mb-6">Let&apos;s Ignite Your Vision</h2>
        </CardTitle>

        <p className="text-base leading-relaxed mb-6 max-w-2xl mx-auto">
          Have an idea, a business challenge, or a project in mind? Let&apos;s
          start a conversation and explore how Open Heptagon can help bring your
          vision to life through the right people and technology.
        </p>
      </CardHeader>

      <CardContent>
        {isSent ? (
          <div className="py-8 text-center" role="status" aria-live="polite">
            <div className="flex justify-center mb-4">
              <Icon
                name="CheckCircle"
                className="w-16 h-16 text-green-500 dark:text-green-400"
              />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              Message Delivered!
            </h3>

            <p className="text-base leading-relaxed mb-6">
              We received your message. Expect to hear from our team soon.
            </p>

            <Button
              type="button"
              onClick={() => setIsSent(false)}
              variant="outline"
              className="mx-auto"
            >
              Send Another Message
            </Button>
          </div>
        ) : (
          <form
            id="contact-us"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 text-left"
            noValidate
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="Full Name"
                id="name"
                error={errors.name}
                required
              >
                <input type="text" autoComplete="name" {...register('name')} />
              </FormField>

              <FormField
                label="Email Address"
                id="email"
                error={errors.email}
                required
              >
                <input
                  type="email"
                  autoComplete="email"
                  {...register('email')}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                label="Company Name"
                id="company"
                description="Optional—but it helps us tailor our approach."
                error={errors.company}
              >
                <input
                  type="text"
                  autoComplete="organization"
                  {...register('company')}
                />
              </FormField>

              <FormField
                label="Subject"
                id="subject"
                description="Choose the subject that best captures your needs."
                error={errors.subject}
                required
              >
                <select defaultValue="" {...register('subject')}>
                  <option value="" disabled>
                    Please select a subject
                  </option>
                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <FormField
              label="Message"
              id="message"
              description={
                <>
                  Share the details of your project or question. The more you
                  tell us now, the more context we bring to your solution.
                  <br />
                  <span className="text-slate-500 dark:text-frost/80">
                    (e.g., project scope, timeline, budget, etc.)
                  </span>
                </>
              }
              error={errors.message}
              required
            >
              <textarea rows={5} maxLength={5000} {...register('message')} />
            </FormField>

            <div className="space-y-2 text-sm text-slate-600 dark:text-frost/80">
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="privacy"
                  aria-invalid={errors.privacy ? true : undefined}
                  className={cn(
                    'mt-0.5 rounded border-slate-300 dark:border-slate-700 text-indigo dark:text-sky focus:ring-sky dark:focus:ring-indigo/50',
                    errors.privacy && 'border-red-500 dark:border-red-500'
                  )}
                  {...register('privacy')}
                />

                <label htmlFor="privacy" className="flex-1">
                  I agree to the{' '}
                  <Link
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="inlineLink"
                    className="text-sm"
                    aria-label="Read our privacy policy in a new tab"
                  >
                    privacy policy
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="inlineLink"
                    className="text-sm"
                    aria-label="Read our terms of service in a new tab"
                  >
                    terms of service
                  </Link>
                  .
                </label>
              </div>

              <ValidationError error={errors.privacy} />
            </div>

            <div className="mt-4 flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-center">
              {TURNSTILE_SITE_KEY ? (
                <Turnstile
                  ref={turnstileRef}
                  siteKey={TURNSTILE_SITE_KEY}
                  onSuccess={(value) => {
                    setToken(value);
                    clearErrors('root.server');
                  }}
                  onExpire={() => setToken(null)}
                  onError={() => setToken(null)}
                  options={{ theme: 'auto' }}
                />
              ) : null}

              <div>
                <Button
                  type="submit"
                  variant="cta"
                  disabled={isSubmitting || !isValid}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {isSubmitting ? (
                      <>
                        Sending...
                        <Icon name="ArrowRight" className="animate-pulse" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <Icon name="Send" />
                      </>
                    )}
                  </span>
                </Button>

                {isSubmitting && (
                  <p className="mt-2 flex items-center text-indigo dark:text-sky">
                    <Icon name="Rocket" className="mr-2 inline animate-pulse" />
                    Sending your message...
                  </p>
                )}

                {errors.root?.server?.message && (
                  <p
                    className="mt-3 text-sm text-red-600 dark:text-red-400"
                    role="alert"
                  >
                    {errors.root.server.message}
                  </p>
                )}
              </div>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}

/*
 * ZOD v3 NOTES (only if you are NOT on Zod v4):
 *
 * 1. Replace the subject enum error:
 *      z.enum(subjects, { errorMap: () => ({ message: 'Please select a subject.' }) })
 *
 * 2. Replace the email chain with:
 *      z.string().trim().min(1, 'Email address is required.')
 *        .email('Please enter a valid email address.')
 *        .max(254, 'Email address is too long.')
 *
 * Also make sure @hookform/resolvers is v3.x for Zod v3, and v5.x for Zod v4.
 */
