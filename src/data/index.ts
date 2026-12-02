import {
  AnchorLink,
  CompanyLink,
  CompanyValue,
  Fact,
  Feature,
  Implementation,
  ManagementTeam,
  PolicyItem,
  QuickLink,
  ServiceCategory,
  SiteMapRoute,
  SocialLink,
} from './types';
import { Globe, GraduationCap, Handshake, Users } from 'lucide-react';

// TODO: all of these should come from a database or CMS
export const socialLinks: SocialLink[] = [
  {
    href: 'mailto:support@openheptagon.com',
    icon: 'Mail',
    label: 'Email',
    hoverColor: 'group-hover:text-sky dark:group-hover:text-indigo',
  },
  {
    href: 'https://www.linkedin.com/company/openheptagon/',
    icon: 'Linkedin',
    label: 'LinkedIn',
    hoverColor: 'group-hover:text-sky dark:group-hover:text-indigo',
  },
];

export const hero_component = {
  blog: {
    imagesrc: '/blog/blog-background.webp',
    label: 'Insights & Perspectives',
    heading: 'Explore Our Blog',
    description:
      'Discover practical insights, fresh ideas, and perspectives on technology, talent, and business growth. Explore emerging trends, industry developments, and thoughtful discussions that help businesses and professionals navigate an evolving digital landscape.',
  },

  about: {
    imagesrc: '/images/about-us-2.png',
    label: 'About Us',
    heading: 'Connecting Possibilities',
    description:
      'Open Heptagon brings people, technology, and business opportunities together. We help organizations find the right talent, develop effective technology solutions, and turn business needs into meaningful progress through collaboration and expertise.',
  },

  services: {
    imagesrc: '/images/service.png',
    label: 'Our Services',
    heading: 'Empowering Your Business with Technology',
    description:
      'From IT staffing and talent acquisition to custom software development and technology consulting, we provide practical solutions tailored to your business needs. Our goal is to help organizations build capable teams, improve operations, and support sustainable growth.',
  },

  careers: {
    imagesrc: '/careers/careers-hero.png',
    label: 'Careers',
    heading: 'Join Our Team',
    description:
      'Discover opportunities to grow your career while working with people and organizations across different industries and locations. Whether your expertise is in technology, business development, or operations, explore opportunities to contribute your skills and build meaningful professional connections.',
  },

  portfolio: {
    imagesrc: '/case-studies/portfolio.webp',
    label: 'Portfolio',
    heading: 'Our Work',
    description:
      'Explore selected projects, software solutions, and professional collaborations that reflect our capabilities and approach. From technology development to talent solutions, discover how we work with businesses to address practical challenges and create lasting value.',
  },

  'blog-library': {
    imagesrc: '/blog/blog_library.png',
    label: 'Blog Library',
    heading: 'Insights & Perspectives',
    description:
      'Browse our collection of articles, industry insights, and practical resources covering technology, software development, talent, and business innovation. Find useful perspectives and ideas designed to inform decisions, encourage new thinking, and support continuous learning.',
  },
};

export const benefits = [
  'Connecting businesses with qualified professionals worldwide',
  'Adapting our services to meet unique business needs',
  'Bringing software development and technology knowledge together',
  'Supporting different teams, projects, and business requirements',
  'Building lasting relationships that create opportunities for growth',
];

export const features: Feature[] = [
  {
    title: 'IT Staffing & Recruitment',
    description:
      'Connecting businesses with qualified IT professionals and helping organizations build skilled, reliable teams to meet their workforce needs.',
    icon: 'Users',
  },
  {
    title: 'Custom Software Development',
    description:
      'Designing, developing, and delivering customized software applications that address business requirements and support long-term growth.',
    icon: 'Code2',
  },
  {
    title: 'IT Solutions & Integration',
    description:
      'Providing technology solutions and integrating systems to improve connectivity, streamline workflows, and support business operations.',
    icon: 'Network',
  },
  {
    title: 'Technology Consulting',
    description:
      'Offering professional guidance and technical expertise to help businesses solve complex challenges and make informed technology decisions.',
    icon: 'Lightbulb',
  },
  {
    title: 'Cloud & Digital Transformation',
    description:
      'Helping organizations modernize their technology infrastructure, adopt cloud solutions, and improve their digital capabilities.',
    icon: 'CloudCog',
  },
  {
    title: 'Business & IT Operations',
    description:
      'Supporting business and technology operations through process improvement, operational coordination, and efficient workflow management.',
    icon: 'Settings2',
  },
];

export const policyItems: PolicyItem[] = [
  {
    id: 'information',
    title: 'Information We Collect',
    icon: 'Eye',
    content: `We collect information you provide directly to us when you fill out contact forms, subscribe to newsletters, or communicate with us. This information may include:

            • Name, email address, and phone number
            • Company name and job title
            • Project requirements and business needs
            • IP address and device information
            • Any other information you choose to provide`,
  },
  {
    id: 'usage',
    title: 'How We Use Your Information',
    icon: 'FileText',
    content: `We use the information we collect to:

            • Provide and improve our services
            • Process and complete transactions
            • Send technical notices and support messages
            • Respond to your comments and requests
            • Share updates about products, services, and events
            • Analyze trends and personalize your experience`,
  },
  {
    id: 'sharing',
    title: 'Information Sharing',
    icon: 'Users',
    content: `We may share your information with:

            • Service providers who support our operations
            • Professional advisors like lawyers, accountants, and insurers
            • Regulatory authorities, government agencies, and law enforcement

            We do not sell your personal information.`,
  },
  {
    id: 'security',
    title: 'Data Security',
    icon: 'Lock',
    content: `We take reasonable measures to protect your information from unauthorized access or mishandling. Our measures include:

            • Data encryption in transit using SSL
            • Regular security assessments
            • Strict access controls and authentication
            • Server-side data protection mechanisms`,
  },
  {
    id: 'cookies',
    title: 'Cookies & Tracking',
    icon: 'Cookie',
    content: `We use cookies and similar technologies to track activity on our website and retain certain data. Cookies are small pieces of data that may include an anonymous unique identifier.

              You can instruct your browser to refuse cookies, though some parts of our website might not function properly.`,
  },
  {
    id: 'rights',
    title: 'Your Rights',
    icon: 'Shield',
    content: `Depending on your location, you may have rights regarding your personal information, including:

              • Access, correction, or deletion
              • Restricting processing or objecting to certain uses
              • Data portability

Contact us to exercise any rights you have.`,
  },
  {
    id: 'updates',
    title: 'Updates to this Policy',
    icon: 'Bell',
    content: `We may update this Privacy Policy from time to time. Any changes will be posted on this page along with a revised "Last Updated" date.

              We will also provide notice via email and/or a prominent notice on our website before changes take effect.`,
  },
  {
    id: 'legal',
    title: 'Contractual Provisions',
    icon: 'FileText',
    content:
      'Our engagements are supported by a comprehensive framework—including a Statement of Work (SOW) and corresponding legal agreements—that outlines scope, deliverables, payment terms, and confidentiality requirements. These provisions ensure mutual accountability and clarity at every stage. Please note that any changes outside the agreed scope may incur additional fees, and all legal matters are governed by the laws of Mississippi. Our standard NDA template is available upon request.',
  },
];

export const quickLinks: QuickLink[] = [
  {
    href: '/',
    label: 'Home',
    icon: 'Home',
    description: 'Back to our homepage',
  },
  {
    href: '/about',
    label: 'About',
    icon: 'Info',
    description: 'Learn more about us',
  },
  {
    href: '/services',
    label: 'Services',
    icon: 'Briefcase',
    description: 'What we can do for you',
  },
  {
    href: '/portfolio',
    label: 'Portfolios',
    icon: 'BriefcaseBusiness',
    description: 'See our past work',
  },
  {
    href: '/blog',
    label: 'Blog',
    icon: 'Newspaper',
    description: 'Latest tech insights',
  },
  {
    href: '/contact',
    label: 'Contact',
    icon: 'Mail',
    description: 'Get in touch with us',
  },
];

export const companySocialLinks: CompanyLink[] = [
  {
    href: 'https://www.linkedin.com/company/open-heptagon-inc/',
    icon: 'Linkedin',
    label: 'LinkedIn',
    color: 'bg-[#0077B5]/20 hover:bg-[#0077B5]/30 text-[#0077B5]',
  },
  // {
  //   href: 'https://x.com/openheptagon32857',
  //   icon: 'Twitter',
  //   label: 'Twitter',
  //   color: 'bg-[#1DA1F2]/20 hover:bg-[#1DA1F2]/30 text-[#1DA1F2]',
  // },
  // {
  //   href: 'https://github.com/openheptagon/site',
  //   icon: 'Github',
  //   label: 'GitHub',
  //   color:
  //     'bg-slate-500/20 hover:bg-slate-500/30 text-slate-500 dark:text-slate-400',
  // },
];

export const implementations: Implementation[] = [
  {
    title: 'IT Staffing & Recruitment',
    icon: 'Users',
    items: [
      'IT Talent Recruitment',
      'Candidate Screening & Matching',
      'Technical Talent Sourcing',
      'Team Augmentation',
      'Recruitment Coordination',
    ],
  },
  {
    title: 'Software Development',
    icon: 'Code',
    items: [
      'Custom Application Development',
      'Frontend & Backend Development',
      'API Development & Integration',
      'Quality Assurance',
      'Maintenance & Improvements',
    ],
  },
  {
    title: 'Technology Consulting',
    icon: 'Lightbulb',
    items: [
      'Technology Assessment',
      'Solution Architecture',
      'Technology Recommendations',
      'System Integration',
      'Technical Guidance',
    ],
  },
];

export const serviceCategories: ServiceCategory[] = [
  {
    category: 'IT Staffing & Recruitment',
    description:
      'Connecting businesses with qualified IT professionals to build capable and reliable teams.',
    services: [
      {
        title: 'IT Talent Recruitment',
        description:
          'Finding qualified professionals who match your technical requirements and business needs:',
        features: [
          'IT talent sourcing and candidate screening',
          'Technical skill and experience assessment',
          'Candidate matching and selection',
          'Recruitment coordination',
          'Support throughout the hiring process',
        ],
        icons: ['Users', 'UserSearch', 'BriefcaseBusiness'],
      },
      {
        title: 'Team Augmentation',
        description:
          'Helping businesses extend their teams with skilled technology professionals:',
        features: [
          'Software developers and engineers',
          'Frontend and backend specialists',
          'Technical project professionals',
          'Flexible staffing support',
          'Collaboration with existing teams',
        ],
        icons: ['UsersRound', 'UserPlus', 'Network'],
      },
    ],
  },
  {
    category: 'Software Development',
    description:
      'Designing and developing software applications tailored to business requirements.',
    services: [
      {
        title: 'Custom Application Development',
        description:
          'Building digital applications that address specific business needs:',
        features: [
          'Web application development',
          'Frontend development',
          'Responsive user interfaces',
          'Application integration',
          'Ongoing improvements and maintenance',
        ],
        icons: ['Code2', 'MonitorSmartphone', 'Layers'],
      },
      {
        title: 'Backend & API Development',
        description:
          'Developing reliable application foundations and backend services:',
        features: [
          'Backend application development',
          'API design and integration',
          'Database design and management',
          'Application security considerations',
          'Performance and scalability improvements',
        ],
        icons: ['Database', 'Server', 'Workflow'],
      },
    ],
  },
  {
    category: 'Technology Consulting',
    description:
      'Providing technical guidance to help businesses evaluate options and make informed technology decisions.',
    services: [
      {
        title: 'Technology Strategy & Architecture',
        description:
          'Helping organizations plan technology solutions around their goals:',
        features: [
          'Technology assessment',
          'Architecture planning',
          'Technology stack recommendations',
          'System design and scalability planning',
          'Technical improvement recommendations',
        ],
        icons: ['Lightbulb', 'Blocks', 'GitBranch'],
      },
    ],
  },
  {
    category: 'IT Solutions & Operations',
    description:
      'Supporting connected systems, efficient workflows, and reliable technology operations.',
    services: [
      {
        title: 'IT Solutions & Integration',
        description:
          'Connecting technology systems and supporting business processes:',
        features: [
          'System integration',
          'Business application connectivity',
          'Workflow improvement',
          'Technical operations support',
          'Technology coordination',
        ],
        icons: ['Network', 'Settings2', 'Workflow'],
      },
    ],
  },
];

export const downToEarthValues = [
  {
    title: 'Genuine Relationships',
    description:
      'Building trust through authentic connections and open communication',
  },
  {
    title: 'Technical Excellence',
    description: 'Delivering robust solutions with modern best practices',
  },
  {
    title: 'Southern Hospitality',
    description: 'Bringing warmth and care to every interaction and project',
  },
];

export const missionStatement = {
  quote:
    'We believe in connecting people, technology, and opportunities to create a better future for businesses and professionals.',
  person: 'Xavier Sun',
  title: 'CEO, Open Heptagon, Inc.',
};

export const communityActivities = [
  {
    icon: GraduationCap,
    title: 'Technology Education',
    description: 'Encouraging technology learning and knowledge sharing.',
  },
  {
    icon: Users,
    title: 'Career Development',
    description: 'Helping professionals explore career opportunities.',
  },
  {
    icon: Globe,
    title: 'Global Collaboration',
    description: 'Connecting people and opportunities across borders.',
  },
  {
    icon: Handshake,
    title: 'Community Partnerships',
    description: 'Building meaningful relationships through collaboration.',
  },
];

export const companyValues: CompanyValue[] = [
  {
    iconName: 'Handshake',
    title: 'Trust & Integrity',
    description:
      'Building honest, transparent, and dependable relationships with our clients, partners, and professionals.',
  },
  {
    iconName: 'Lightbulb',
    title: 'Innovation',
    description:
      'Embracing new ideas and technologies to create practical solutions and meaningful business value.',
  },
  {
    iconName: 'Globe2',
    title: 'Global Collaboration',
    description:
      'Connecting diverse talent, perspectives, and opportunities across geographical boundaries.',
  },
  {
    iconName: 'Target',
    title: 'Commitment to Excellence',
    description:
      'Delivering quality work, taking responsibility, and continuously improving our services.',
  },
];

export const managementTeam: ManagementTeam[] = [
  {
    name: 'Xavier Sun',
    role: 'CEO & Director of Business Development and Sales',
    image: '/team/Xavier.png',
    linkedin: 'https://www.linkedin.com/in/xavier-sun',
    email: 'xavier.sun@openheptagon.com',
  },
  {
    name: 'James S. Ohep',
    role: 'Software Development Manager',
    image: '/team/James.png',
    linkedin: 'https://www.linkedin.com/in/james-s-ohep/',
    email: 'james.s@openheptagon.com',
  },
  {
    name: 'Alex Huang',
    role: 'Director of Operations',
    image: '/team/Alex.png',
    linkedin: 'https://www.linkedin.com/in/alex-huang-ca/',
    email: 'alex.h@openheptagon.com',
  },
];

export const facts: Fact[] = [
  { label: 'Founded', value: '2024', icon: 'Rocket' },
  {
    label: 'Location',
    value: 'San Jose, California, USA (Remote-first)',
    icon: 'Laptop',
  },
  {
    label: 'Focus',
    value: 'IT Staffing, Software Development & Technology Consulting',
    icon: 'Code2',
  },
  {
    label: 'Clients Served',
    value:
      'Remote-first, serving clients and professionals across geographical boundaries',
    icon: 'Users',
  },
];

export const connectWithUs: AnchorLink[] = [
  {
    href: 'https://www.linkedin.com/company/openheptagon/',
    label: 'LinkedIn',
    icon: 'LinkedinIcon',
  },
  {
    href: 'https://github.com/openheptagon/site',
    label: 'GitHub',
    icon: 'Github',
  },
];

export const staticRoutes: Array<Partial<SiteMapRoute>> = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/blog', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog/all', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/privacy-policy', priority: 0.5, changeFrequency: 'yearly' },
];

export const partners = [
  // Larger companies (replace with the ones you actually work with)
  { name: 'Microsoft', logo: '/partners/microsoft.webp' },
  { name: 'Google Cloud', logo: '/partners/google-cloud.webp' },
  { name: 'Amazon Web Services', logo: '/partners/aws.webp' },
  { name: 'Salesforce', logo: '/partners/salesforce.webp' },
  { name: 'Oracle', logo: '/partners/oracle.webp' },
  { name: 'IBM', logo: '/partners/ibm.webp' },
  { name: 'Cisco', logo: '/partners/cisco.webp' },
  { name: 'SAP', logo: '/partners/sap.webp' },
  { name: 'Adobe', logo: '/partners/adobe.webp' },
  { name: 'Atlassian', logo: '/partners/atlassian.webp' },

  // Clients & community partners
  {
    name: 'Fourth Party',
    logo: '/partners/fourth-party.webp',
    href: '/portfolio/fourth-party',
  },
  {
    name: 'Room in the Inn Memphis',
    logo: '/partners/room-in-the-inn.webp',
    href: '/portfolio/room-in-the-inn-memphis',
  },
  { name: 'Everwell Medical Technologies', logo: '/partners/everwell.webp' },
  { name: 'GiveCamp Memphis', logo: '/partners/givecamp-memphis.webp' },
];

export const images = [
  {
    src: '/images/home_background.png',
    alt: "Xavier's Introduction Speech",
  },
  {
    src: '/images/the-story-behind-open-heptagon-1.webp',
    alt: 'Open Heptagon Office',
  },
  {
    src: '/images/company-office-building.png',
    alt: 'Open Heptagon Team',
  },
];
