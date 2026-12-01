import type { Metadata } from 'next';
import PageWrapper from '@/components/PageWrapper';
import { TableOfContents, LegalSection, LegalSections } from './components';
import { Link } from '@/components/ui/link';

export const metadata: Metadata = {
  title: 'Terms of Service | Open Heptagon, Inc.',
  description:
    'Review the Terms of Service governing access to and use of the Open Heptagon, Inc. website and its IT staffing, recruitment, software development, and consulting services.',
  alternates: {
    canonical: '/terms-of-service',
  },
  openGraph: {
    title: 'Terms of Service | Open Heptagon, Inc.',
    description:
      'Terms governing access to and use of the Open Heptagon website.',
    url: 'https://openheptagon.com/terms',
    images: [
      {
        url: '/images/social-card.webp',
        width: 1200,
        height: 630,
        alt: 'Open Heptagon Terms of Service',
      },
    ],
  },
};

export default function TermsOfServicePage() {
  return (
    <PageWrapper>
      <main className="container mx-auto max-w-7xl px-6 py-16">
        <header className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider">
            Legal
          </p>

          <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-5xl">
            Terms of Service
          </h1>

          <p className="max-w-3xl text-lg text-muted-foreground">
            These Terms of Service govern your access to and use of the Open
            Heptagon, Inc. website and related services. Please review them
            carefully before using our website or submitting information.
          </p>

          <p className="mt-5 text-sm text-muted-foreground">
            Last Updated: November 29, 2026
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-[260px_1fr]">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <TableOfContents />
          </aside>

          <div className="min-w-0">
            <LegalSections>
              <LegalSection
                id="introduction"
                title="Introduction and Agreement"
              >
                <p>
                  Welcome to Open Heptagon, Inc. (&quot;Open Heptagon,&quot;
                  &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). We are a
                  US-based IT staffing and technology consulting company
                  headquartered in San Jose, California.
                </p>

                <p>
                  These Terms of Service (&quot;Terms&quot;) govern your access
                  to and use of our website at <u>https://openheptagon.com</u>,
                  including its pages, content, features, and contact or
                  application forms.
                </p>

                <p>
                  By accessing or using our website, you agree to these Terms.
                  If you do not agree, please discontinue using the website.
                </p>

                <p>
                  Separate written agreements may apply to specific services
                  provided to clients, contractors, or other business partners.
                  Where applicable, those agreements govern the relevant
                  business relationship.
                </p>
              </LegalSection>

              <LegalSection id="definitions" title="Definitions">
                <ul>
                  <li>
                    <strong>Website:</strong> The Open Heptagon website and its
                    publicly available pages and features.
                  </li>
                  <li>
                    <strong>Services:</strong> The professional services offered
                    by Open Heptagon, including IT staffing, recruitment,
                    software development, and technology consulting.
                  </li>
                  <li>
                    <strong>Client:</strong> A business or organization that
                    contacts or engages Open Heptagon for professional services.
                  </li>
                  <li>
                    <strong>Candidate:</strong> An individual who submits an
                    application, expresses interest in an opportunity, or
                    participates in a recruitment process.
                  </li>
                  <li>
                    <strong>User:</strong> Any person who accesses or uses the
                    Website.
                  </li>
                  <li>
                    <strong>Content:</strong> Text, graphics, images, logos,
                    documents, and other materials made available through the
                    Website.
                  </li>
                </ul>
              </LegalSection>

              <LegalSection id="services" title="Our Services">
                <p>
                  Open Heptagon provides IT staffing and technology consulting
                  services to businesses and organizations. Our services may
                  include:
                </p>

                <ul>
                  <li>
                    IT staffing and recruitment, including talent sourcing,
                    candidate screening, and professional placement support.
                  </li>
                  <li>Custom software and web application development.</li>
                  <li>Technology consulting and solution planning.</li>
                  <li>IT project coordination and operational support.</li>
                  <li>
                    Related technology and professional services agreed upon
                    with our clients.
                  </li>
                </ul>

                <p>
                  The availability and scope of services may vary depending on
                  project requirements, business needs, and applicable
                  agreements.
                </p>

                <p>
                  Specific deliverables, fees, timelines, responsibilities, and
                  service conditions may be established in separate written
                  agreements between Open Heptagon and its clients.
                </p>
              </LegalSection>

              <LegalSection
                id="eligibility"
                title="Eligibility and User Responsibilities"
              >
                <p>
                  You agree to use the Website only for lawful purposes and in
                  accordance with these Terms. You are responsible for ensuring
                  that information you provide is accurate, current, and
                  complete.
                </p>

                <p>
                  If you submit information on behalf of a company or another
                  person, you represent that you are authorized to do so.
                </p>

                <p>
                  Candidates are responsible for providing truthful information
                  about their qualifications, experience, employment history,
                  and professional background.
                </p>
              </LegalSection>

              <LegalSection
                id="prohibited-activities"
                title="Prohibited Activities"
              >
                <p>You agree not to:</p>

                <ul>
                  <li>
                    Use the Website for unlawful, fraudulent, or misleading
                    purposes.
                  </li>
                  <li>
                    Submit false, inaccurate, or misleading applications or
                    business information.
                  </li>
                  <li>
                    Attempt to gain unauthorized access to our systems, servers,
                    or data.
                  </li>
                  <li>
                    Interfere with the security, availability, or operation of
                    the Website.
                  </li>
                  <li>
                    Upload malicious code, harmful files, or content intended to
                    disrupt our systems.
                  </li>
                  <li>
                    Copy, reproduce, distribute, or exploit Website content
                    without authorization, except where permitted by law.
                  </li>
                  <li>
                    Impersonate another person or misrepresent your identity or
                    affiliation.
                  </li>
                </ul>
              </LegalSection>

              <LegalSection
                id="recruitment"
                title="Job Applications and Recruitment"
              >
                <p>
                  Open Heptagon may publish employment, contract, freelance, or
                  other professional opportunities through the Website.
                </p>

                <p>
                  By submitting an application or expressing interest in an
                  opportunity, you acknowledge that:
                </p>

                <ul>
                  <li>
                    You are providing information voluntarily and are
                    responsible for its accuracy.
                  </li>
                  <li>
                    Submission of an application does not guarantee an
                    interview, job offer, contract, or employment.
                  </li>
                  <li>
                    Recruitment decisions depend on the requirements of the
                    opportunity and the relevant selection process.
                  </li>
                  <li>
                    Open Heptagon may contact you regarding your application or
                    relevant professional opportunities.
                  </li>
                  <li>
                    Opportunities may be changed, suspended, or withdrawn
                    without prior notice.
                  </li>
                </ul>

                <p>
                  We do not guarantee that every application will receive an
                  individual response.
                </p>

                <p>
                  Information submitted during recruitment is handled in
                  accordance with our Privacy Policy.
                </p>
              </LegalSection>

              <LegalSection
                id="intellectual-property"
                title="Intellectual Property"
              >
                <p>
                  Unless otherwise stated, the Website and its original content,
                  design, branding, graphics, logos, text, and other materials
                  are owned by or licensed to Open Heptagon, Inc. and are
                  protected by applicable intellectual property laws.
                </p>

                <p>
                  You may access and use Website content for personal,
                  informational, and legitimate business purposes.
                </p>

                <p>
                  You may not reproduce, modify, distribute, publish, sell, or
                  commercially exploit our content without our prior written
                  permission, except as permitted by law.
                </p>

                <p>
                  Intellectual property rights relating to client projects,
                  custom software, and contracted deliverables are governed by
                  the applicable written agreements.
                </p>
              </LegalSection>

              <LegalSection
                id="privacy"
                title="Privacy and Personal Information"
              >
                <p>
                  We may collect information when you visit our Website, contact
                  us, submit a business inquiry, or apply for an opportunity.
                </p>

                <p>
                  Personal information may include your name, email address,
                  phone number, professional background, resume, employment
                  information, and other information you choose to provide.
                </p>

                <p>
                  We handle personal information in accordance with our Privacy
                  Policy, which explains how information is collected, used,
                  stored, and shared.
                </p>

                <p>
                  Please review our{' '}
                  <Link href="/privacy-policy">Privacy Policy</Link> for
                  additional information.
                </p>
              </LegalSection>

              <LegalSection
                id="third-party"
                title="Third-Party Services and Links"
              >
                <p>
                  Our Website may contain links to third-party websites,
                  platforms, or services. These resources may be provided for
                  convenience or to support communication and business
                  activities.
                </p>

                <p>
                  Open Heptagon does not control and is not responsible for the
                  content, policies, security, or practices of third-party
                  websites or services.
                </p>

                <p>
                  Your use of third-party services is subject to their own terms
                  and privacy policies.
                </p>
              </LegalSection>

              <LegalSection
                id="availability"
                title="Website Availability and Modifications"
              >
                <p>
                  We aim to keep our Website accessible and its information
                  reasonably current. However, we do not guarantee
                  uninterrupted, error-free, or continuous availability.
                </p>

                <p>
                  We may update, modify, suspend, or discontinue any part of the
                  Website or its content at any time.
                </p>

                <p>
                  We may also revise these Terms from time to time. Updated
                  Terms will be published on this page with a revised update
                  date.
                </p>
              </LegalSection>

              <LegalSection id="disclaimers" title="Disclaimers">
                <p>
                  The Website and its content are provided on an &quot;as
                  is&quot; and &quot;as available&quot; basis, to the extent
                  permitted by applicable law.
                </p>

                <p>
                  While we make reasonable efforts to provide useful and
                  accurate information, we do not guarantee that all Website
                  content is complete, current, accurate, or suitable for every
                  purpose.
                </p>

                <p>
                  Information about services and opportunities on the Website is
                  general information and does not create a commitment to
                  provide services, make an employment offer, or enter into a
                  business relationship.
                </p>
              </LegalSection>

              <LegalSection id="liability" title="Limitation of Liability">
                <p>
                  To the maximum extent permitted by applicable law, Open
                  Heptagon, Inc. and its officers, employees, and
                  representatives will not be liable for indirect, incidental,
                  special, consequential, or punitive damages arising from or
                  related to your use of, or inability to use, the Website.
                </p>

                <p>
                  Nothing in these Terms excludes or limits liability that
                  cannot legally be excluded or limited under applicable law.
                </p>
              </LegalSection>

              <LegalSection id="indemnification" title="Indemnification">
                <p>
                  To the extent permitted by applicable law, you agree to be
                  responsible for losses, claims, and reasonable expenses
                  arising from your unlawful use of the Website, violation of
                  these Terms, or infringement of another person's rights.
                </p>

                <p>
                  This provision does not apply to the extent a claim results
                  from conduct for which applicable law does not permit you to
                  be held responsible.
                </p>
              </LegalSection>

              <LegalSection id="termination" title="Termination">
                <p>
                  We may restrict or suspend access to the Website where
                  reasonably necessary to protect our systems, users, business
                  operations, or legal interests.
                </p>

                <p>
                  You may stop using the Website at any time. Provisions that by
                  their nature should continue after use ends will remain
                  applicable.
                </p>
              </LegalSection>

              <LegalSection
                id="governing-law"
                title="Governing Law and Dispute Resolution"
              >
                <p>
                  These Terms and disputes relating to Website use are subject
                  to applicable laws and legal requirements.
                </p>

                <p>
                  The governing law, venue, and dispute resolution procedures
                  applicable to these Terms must be determined in accordance
                  with the company's legal status and applicable law.
                </p>

                <p>
                  Nothing in this section limits any rights that cannot be
                  waived under applicable law.
                </p>
              </LegalSection>

              <LegalSection
                id="california"
                title="California-Specific Provisions"
              >
                <p>
                  Open Heptagon is headquartered in San Jose, California.
                  Certain California laws may apply to our Website, services,
                  and interactions with users.
                </p>

                <p>
                  Nothing in these Terms is intended to waive or limit rights
                  provided to users under applicable California or federal law.
                </p>

                <p>
                  For information about how we collect and use personal
                  information, please review our Privacy Policy.
                </p>
              </LegalSection>

              <LegalSection id="contact" title="Contact Information">
                <p>
                  If you have questions about these Terms of Service, please
                  contact us:
                </p>

                <address className="not-italic">
                  <strong>Open Heptagon, Inc.</strong>
                  <br />
                  1900 Camden Avenue, Suite 101
                  <br />
                  San Jose, CA 95124
                  <br />
                  United States
                  <br />
                  Website:{' '}
                  <Link href="https://openheptagon.com">openheptagon.com</Link>
                  <br />
                  Email:{' '}
                  <Link href="mailto:jake@openheptagon.com">
                    jake@openheptagon.com
                  </Link>
                </address>
              </LegalSection>
            </LegalSections>
          </div>
        </div>
      </main>
    </PageWrapper>
  );
}
