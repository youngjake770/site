'use client';

import { useRef, useState } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { cn } from '@/lib/utils';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@ui/button';
import { Link } from '@ui/link';
import { FormField, ValidationError } from './FormField';
import { Icon } from '@ui/icon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'Name is required')
    .refine((name) => name.split(/\s+/).length >= 2, {
      message: 'Please enter your full name',
    }),

  email: z.string().trim().email('Please enter a valid email address'),

  company: z.string().optional(),

  subject: z.string().min(1, 'Subject is missing'),

  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters')
    .max(5000, 'Message must be less than 5000 characters'),

  privacy: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the privacy policy',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactForm() {
  const [isSent, setIsSent] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
    reset,
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      company: '',
      subject: '',
      message: '',
      privacy: false,
    },
  });

  const onSubmit = async (values: FormValues) => {
    if (!token) {
      setError('root.server', {
        type: 'server',
        message: 'Please complete the captcha and try again.',
      });
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...values, token }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError('root.server', {
          type: 'server',
          message:
            result.error || 'Unable to send your message. Please try again.',
        });
        return;
      }

      setIsSent(true);
      reset();
    } catch {
      setError('root.server', {
        type: 'server',
        message: 'Something went wrong. Please try again.',
      });
    } finally {
      // Tokens are single-use, so always clear it and request a new one
      turnstileRef.current?.reset();
      setToken(null);
    }
  };

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle>
          <h2 className="tracking-tight mb-6">Let's Ignite Your Vision</h2>
        </CardTitle>

        <p className="text-base leading-relaxed mb-6 max-w-2xl mx-auto">
          Have an idea, a business challenge, or a project in mind? Let's start
          a conversation and explore how Open Heptagon can help bring your
          vision to life through the right people and technology.
        </p>
      </CardHeader>

      <CardContent>
        {isSent ? (
          <div className="py-8 text-center">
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
                  <option value="IT Staffing & Talent Solutions">
                    IT Staffing & Talent Solutions
                  </option>
                  <option value="IT Consulting & Technology">
                    IT Consulting & Technology
                  </option>
                  <option value="Business Partnership">
                    Business Partnership
                  </option>
                  <option value="Software Development">
                    Software Development
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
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

            <div className="text-sm text-slate-600 dark:text-frost/80">
              <label htmlFor="privacy" className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="privacy"
                    {...register('privacy')}
                    className={cn(
                      'rounded border-slate-300 dark:border-slate-700 text-indigo dark:text-sky focus:ring-sky dark:focus:ring-indigo/50',
                      errors.privacy && 'border-red-500 dark:border-red-500'
                    )}
                  />

                  <div>
                    <span className="flex-1">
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
                    </span>
                  </div>
                </div>

                <ValidationError error={errors.privacy} />
              </label>
            </div>
            <div className="mt-4 right-0 flex flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-center">
              <Turnstile
                ref={turnstileRef}
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                onSuccess={setToken}
                onExpire={() => setToken(null)}
                onError={() => setToken(null)}
                options={{ theme: 'auto' }}
              />

              <div>
                <div tabIndex={-1}>
                  <Button
                    type="submit"
                    variant="cta"
                    disabled={isSubmitting || !isDirty || !token}
                  >
                    <span className="flex items-center relative z-10 gap-2">
                      {!isDirty ? (
                        <>
                          Complete the form
                          <Icon name="Brush" />
                        </>
                      ) : isSubmitting ? (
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
                </div>

                {isSubmitting && (
                  <p className="mt-2 text-indigo dark:text-sky flex items-center">
                    <Icon name="Rocket" className="inline mr-2 animate-pulse" />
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
