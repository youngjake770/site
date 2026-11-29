'use client';

import Image from '@/components/image';
import { cn } from '@/lib/utils';
import { Icon } from '@ui/icon';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  careerBenefits,
  CAREERS_EMAIL,
  inputClass,
  opportunityAreas,
  recruitmentSteps,
} from '@/data/careers';

export const CareersHero = () => {
  return (
    <section className="space-y-8">
      <div className="group relative h-64 sm:h-72 md:h-80 lg:h-96 overflow-hidden rounded-lg">
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
          <Image
            src="/careers/careers-hero.png"
            alt="Technology professionals collaborating in a modern workspace"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 75vw"
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-900/35 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-10 lg:p-14 text-white">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-200 mb-3">
            Careers at Open Heptagon
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold max-w-2xl leading-tight">
            Build Your Future With Us
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-100 max-w-xl leading-relaxed">
            Connect your skills with opportunities, develop your experience, and
            discover new possibilities in technology and professional services.
          </p>

          <a
            href="#talent-application"
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-sky-100"
          >
            Introduce Yourself
            <Icon name="ArrowRight" className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="max-w-3xl space-y-4">
        <h3 className="text-2xl md:text-3xl font-bold">
          Your Skills. Your Opportunities. Your Future.
        </h3>

        <p className="text-base md:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          At Open Heptagon, we believe professional opportunities should connect
          people with the right possibilities. Whether your experience is in
          technology, recruitment, consulting, or business operations, we
          welcome you to introduce yourself and explore potential opportunities
          with us.
        </p>
      </div>
    </section>
  );
};

export const WhyJoinUs = () => {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <h3 className="text-2xl md:text-3xl font-bold">
          Why Connect With Open Heptagon?
        </h3>

        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 max-w-3xl">
          We value professional relationships, practical expertise, and
          collaboration. We aim to connect people with opportunities where their
          knowledge and capabilities can make a meaningful contribution.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {careerBenefits.map((benefit) => (
          <Card key={benefit.title} background="off">
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-sky/10 dark:bg-indigo/20">
                <Icon
                  name={
                    benefit.icon as React.ComponentProps<typeof Icon>['name']
                  }
                  className="w-6 h-6 text-sky dark:text-indigo"
                />
              </div>

              <h4 className="text-xl font-semibold">{benefit.title}</h4>

              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {benefit.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export const OpportunityAreas = () => {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <h3 className="text-2xl md:text-3xl font-bold">
          Explore Your Career Interests
        </h3>

        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 max-w-3xl">
          We welcome professionals with different backgrounds and capabilities.
          Introduce yourself in an area that matches your experience and
          interests.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {opportunityAreas.map((area) => (
          <Card key={area.title} background="off">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-sky/10 dark:bg-indigo/20 shrink-0">
                <Icon
                  name={area.icon as React.ComponentProps<typeof Icon>['name']}
                  className="w-6 h-6 text-sky dark:text-indigo"
                />
              </div>

              <h4 className="text-lg md:text-xl font-semibold">{area.title}</h4>
            </CardHeader>

            <CardContent>
              <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {area.description}
              </p>

              <a
                href="#talent-application"
                className="inline-flex items-center gap-2 mt-5 font-semibold text-indigo dark:text-sky hover:underline"
              >
                Express Your Interest
                <Icon name="ArrowRight" className="w-4 h-4" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export const RecruitmentProcess = () => {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <h3 className="text-2xl md:text-3xl font-bold">How We Connect</h3>

        <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 max-w-3xl">
          We aim to make the introduction process straightforward and
          transparent, from your first application to a potential opportunity.
        </p>
      </div>

      <Card background="off">
        <CardContent>
          <div className="space-y-8 md:space-y-10 lg:space-y-12 pt-7">
            {recruitmentSteps.map((step, index) => (
              <div key={step.number} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo text-white dark:bg-sky dark:text-slate-900 font-bold shrink-0">
                    {step.number}
                  </div>

                  {index !== recruitmentSteps.length - 1 && (
                    <div className="w-px flex-1 min-h-8 bg-slate-300 dark:bg-slate-600 " />
                  )}
                </div>

                <div className="space-y-2">
                  <h4 className="text-lg font-semibold mb-2">{step.title}</h4>

                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export const TalentApplication = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const area = formData.get('area');
    const experience = formData.get('experience');
    const location = formData.get('location');
    const linkedin = formData.get('linkedin');
    const resumeUrl = formData.get('resumeUrl');
    const message = formData.get('message');

    const subject = `Career Interest - ${name}`;

    const body = `
        Name: ${name}
        Email: ${email}
        Phone: ${phone || 'Not provided'}

        Area of Interest: ${area}
        Years of Experience: ${experience}
        Location: ${location}

        LinkedIn Profile: ${linkedin || 'Not provided'}
        Resume Link: ${resumeUrl || 'Not provided'}

        Introduction:
        ${message || 'No additional message provided.'}
        `;

    const mailtoLink =
      `mailto:${CAREERS_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <section id="talent-application" className="scroll-mt-24">
      <Card className="bg-gradient-to-br from-sky/5 to-indigo/5 dark:from-sky/10 dark:to-indigo/10">
        <CardHeader className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-sky/10 dark:bg-indigo/20">
              <Icon name="Send" className="w-6 h-6 text-sky dark:text-indigo" />
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold">
                Introduce Yourself
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                Join our professional talent network.
              </p>
            </div>
          </div>

          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Tell us about yourself, your experience, and the opportunities
            you're interested in. Our team can review your information when
            relevant opportunities arise.
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label htmlFor="career-name" className="font-medium">
                  Full Name *
                </label>

                <input
                  id="career-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="career-email" className="font-medium">
                  Email Address *
                </label>

                <input
                  id="career-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="career-phone" className="font-medium">
                  Phone Number
                </label>

                <input
                  id="career-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Your phone number"
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="career-location" className="font-medium">
                  Current Location *
                </label>

                <input
                  id="career-location"
                  name="location"
                  type="text"
                  required
                  autoComplete="country-name"
                  placeholder="City, Country"
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="career-area" className="font-medium">
                  Area of Interest *
                </label>

                <select
                  id="career-area"
                  name="area"
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select an area
                  </option>
                  <option value="IT Staffing & Recruitment">
                    IT Staffing & Recruitment
                  </option>
                  <option value="Software Development">
                    Software Development
                  </option>
                  <option value="Technology Consulting">
                    Technology Consulting
                  </option>
                  <option value="Business Operations">
                    Business Operations
                  </option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="career-experience" className="font-medium">
                  Years of Experience *
                </label>

                <select
                  id="career-experience"
                  name="experience"
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select experience
                  </option>
                  <option value="Entry Level">Entry Level</option>
                  <option value="1-2 years">1-2 years</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="6-10 years">6-10 years</option>
                  <option value="10+ years">10+ years</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="career-linkedin" className="font-medium">
                LinkedIn Profile
              </label>

              <input
                id="career-linkedin"
                name="linkedin"
                type="url"
                placeholder="https://www.linkedin.com/in/your-profile"
                className={inputClass}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="career-resume" className="font-medium">
                Upload Your Resume / CV
              </label>

              <label
                htmlFor="career-resume"
                className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 p-8 text-center cursor-pointer transition hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-slate-800"
              >
                <Icon
                  name="UploadCloud"
                  className="w-10 h-10 text-indigo-500 dark:text-sky"
                />

                <div>
                  <p className="font-semibold text-slate-800 dark:text-white">
                    Drag your CV here or{' '}
                    <span className="text-indigo-600 dark:text-sky underline">
                      browse files
                    </span>
                  </p>

                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    PDF, DOC, or DOCX · Maximum 5 MB
                  </p>
                </div>

                <input
                  id="career-resume"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                />
              </label>
            </div>

            <div className="space-y-2">
              <label htmlFor="career-message" className="font-medium">
                Tell Us About Yourself *
              </label>

              <textarea
                id="career-message"
                name="message"
                required
                rows={5}
                placeholder="Briefly introduce yourself, describe your skills, and tell us what kind of opportunities you're looking for."
                className={cn(inputClass, 'resize-y')}
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                id="career-consent"
                type="checkbox"
                required
                className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />

              <label
                htmlFor="career-consent"
                className="text-sm leading-relaxed text-slate-600 dark:text-slate-300"
              >
                I agree to have the information I submit used to review my
                professional profile and contact me about relevant
                opportunities.
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-7 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:bg-sky-600 dark:hover:bg-sky-700"
            >
              Submit Your Profile
              <Icon name="ArrowRight" className="w-4 h-4" />
            </button>

            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Your email application will be prepared in your default email
              application. No information is uploaded or stored by this form.
            </p>
          </form>
        </CardContent>
      </Card>
    </section>
  );
};

export const ClientCareersSection = () => {
  return (
    <article
      className={cn(
        'space-y-12 lg:space-y-16',
        'bg-white dark:bg-slate-800 rounded-xl',
        'p-0 sm:p-8 lg:p-10'
      )}
    >
      <CareersHero />

      <WhyJoinUs />

      <OpportunityAreas />

      <RecruitmentProcess />

      <TalentApplication />
    </article>
  );
};
