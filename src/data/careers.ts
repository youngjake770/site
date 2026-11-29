import { Career } from './types';

export const careers: Career[] = [
  {
    id: 'talent-acquisition-specialist',
    title: 'Talent Acquisition Specialist',
    department: 'Recruitment',
    employmentType: 'Contract',
    workMode: 'Remote',
    location: 'United States',
    description:
      'Support candidate sourcing, screening, and recruitment coordination.',
    requirements: [
      'Experience with candidate sourcing',
      'Strong communication skills',
      'Ability to coordinate recruitment activities',
    ],
  },
];

export const careerBenefits = [
  {
    icon: 'Globe',
    title: 'Global Opportunities',
    description:
      'Connect with businesses and professionals across different markets and regions.',
  },
  {
    icon: 'TrendingUp',
    title: 'Professional Growth',
    description:
      'Explore opportunities to develop your skills and expand your professional experience.',
  },
  {
    icon: 'Handshake',
    title: 'Meaningful Connections',
    description:
      'Build professional relationships through collaboration and shared goals.',
  },
  {
    icon: 'Lightbulb',
    title: 'New Possibilities',
    description:
      'Bring your knowledge, ideas, and perspectives to new professional challenges.',
  },
];

export const opportunityAreas = [
  {
    icon: 'Users',
    title: 'IT Staffing & Recruitment',
    description:
      'Explore opportunities in talent acquisition, candidate sourcing, recruitment coordination, and talent management.',
  },
  {
    icon: 'Code2',
    title: 'Software Development',
    description:
      'Connect with opportunities involving application development, frontend and backend engineering, and software solutions.',
  },
  {
    icon: 'Lightbulb',
    title: 'Technology Consulting',
    description:
      'Apply your technical knowledge to technology assessment, solution planning, and business challenges.',
  },
  {
    icon: 'BriefcaseBusiness',
    title: 'Business Operations',
    description:
      'Explore roles involving business coordination, project support, operations, and client communication.',
  },
];

export const recruitmentSteps = [
  {
    number: '01',
    title: 'Introduce Yourself',
    description:
      'Complete the application form and share your professional background, skills, and interests.',
  },
  {
    number: '02',
    title: 'Application Review',
    description:
      'Our recruitment team reviews your experience, qualifications, and career interests.',
  },
  {
    number: '03',
    title: 'Connect With Our Team',
    description:
      'If your background aligns with an opportunity, we may contact you to discuss the next steps.',
  },
  {
    number: '04',
    title: 'Explore Opportunities',
    description:
      'We discuss relevant opportunities and potential next steps based on your profile.',
  },
];

export const CAREERS_EMAIL = 'jake@openheptagon.com';

export const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-white';
