import { IconProps } from '@/components/ui/icon';
import {
  AnchorLink,
  CaseStudy,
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
  // {
  //   href: 'https://x.com/openheptagon32857',
  //   icon: 'Twitter',
  //   label: 'Twitter/X',
  //   hoverColor: 'group-hover:text-sky dark:group-hover:text-indigo',
  // },
  {
    href: 'https://www.linkedin.com/company/openheptagon/',
    icon: 'Linkedin',
    label: 'LinkedIn',
    hoverColor: 'group-hover:text-sky dark:group-hover:text-indigo',
  },
];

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

export const caseStudies: CaseStudy[] = [
  {
    id: 'fourth-party',
    title: 'Case Study: Fourth Party',
    description:
      'A web-based platform designed to streamline the mediation process, focusing on automation and efficiency.',
    image: '/case-studies/portfolio1.jpg',
    imageAlt: 'Modern mediation platform',
    icons: ['Scale', 'Users', 'MessageSquare'],
    features: [
      {
        icon: 'Calendar',
        title: 'Automated Scheduling & Reminders',
        description:
          'Customizable booking intake forms, client notifications, and automated reminders to improve scheduling efficiency.',
      },
      {
        icon: 'Receipt',
        title: 'Streamlined Payments',
        description:
          'A simplified payment system that integrates invoicing and payment acceptance all in one place.',
      },
      {
        icon: 'MessageSquare',
        title: 'Client Communication',
        description:
          'Easy-to-use chat systems and virtual mediation tools to enhance communication between mediators and clients.',
      },
      {
        icon: 'LayoutDashboard',
        title: 'Comprehensive Dashboard',
        description:
          'A unified interface for managing appointments, payments, and client communication.',
      },
    ],
    stats: [
      {
        icon: 'Clock',
        value: '75%',
        label: 'Less Admin Time',
      },
      {
        icon: 'Users',
        value: '200+',
        label: 'Active Mediators',
      },
      {
        icon: 'TrendingUp',
        value: '40%',
        label: 'Efficiency Increase',
      },
    ],
    caseStudyUrlLabel:
      'Fourth Party is a web-based platform designed to streamline the mediation process. The platform focuses on automating scheduling, payments, and client communication, significantly reducing administrative time and enhancing efficiency for mediators. The comprehensive dashboard allows mediators to manage appointments, payments, and client interactions seamlessly. Check out the website to learn more about how Fourth Party is transforming the mediation process.',
    caseStudyUrl: 'https://fourthparty.app',
  },
  {
    id: 'weed-warriors',
    title: 'Case Study: Weed Warriors',
    description:
      'A comprehensive digital solution for a leading lawn care service provider, modernizing their business operations.',
    image: '/case-studies/portfolio2.jpg',
    imageAlt: 'Lawn care service platform',
    icons: ['Calendar', 'Users', 'Youtube'],
    features: [
      {
        icon: 'Calendar',
        title: 'Service Scheduling',
        description:
          'Automated scheduling system for recurring lawn treatments',
      },
      {
        icon: 'Receipt',
        title: 'Online Bill Pay',
        description:
          'Secure payment portal for customers to manage their accounts',
      },
      {
        icon: 'Smartphone',
        title: 'Mobile Friendly',
        description: 'Responsive design for easy access on any device',
      },
      {
        icon: 'Youtube',
        title: 'Content Integration',
        description:
          'YouTube channel integration for lawn care tips and updates',
      },
    ],
    stats: [
      {
        icon: 'Users',
        value: '1000+',
        label: 'Active Customers',
      },
      {
        icon: 'Clock',
        value: '50%',
        label: 'Reduced Admin Time',
      },
      {
        icon: 'TrendingUp',
        value: '30%',
        label: 'Customer Growth',
      },
    ],
    caseStudyUrlLabel:
      'We helped Weed Warriors create their first website ever, and it has proven to tremenously improve the bottomline of the business. Check out the website to learn more about their services and how they can help you maintain a beautiful lawn.',
    caseStudyUrl: 'https://weedwarriorsjackson.com',
  },
  {
    id: 'gorilla-fund',
    title: 'Technical Consulting: Dian Fossey Gorilla Fund',
    description:
      'Technical expertise for the development of the Gorilla Fund website, focusing on CMS optimization and interactive features.',
    image: '/case-studies/portfolio3.jpg',
    imageAlt: 'Gorilla conservation website',
    icons: ['Code2', 'PenTool', 'Sparkles'],
    features: [
      {
        icon: 'FileCode2',
        title: 'CMS Optimization',
        description:
          "Enhanced content management workflows and documentation for the organization's team.",
      },
      {
        icon: 'PenTool',
        title: 'CSS Styling',
        description:
          'Improved responsive design and visual consistency across the platform.',
      },
      {
        icon: 'Sparkles',
        title: 'Interactive Features',
        description:
          'Implemented dynamic content loading and enhanced user interactions.',
      },
      {
        icon: 'Users',
        title: 'Team Training',
        description:
          'Provided technical guidance and best practices for content management.',
      },
    ],
    stats: [
      {
        icon: 'PenTool',
        value: '25%',
        label: 'Faster Content Updates',
      },
      {
        icon: 'Sparkles',
        value: '40%',
        label: 'Enhanced Interactivity',
      },
      {
        icon: 'Users',
        value: '100%',
        label: 'Team Adoption',
      },
    ],
    caseStudyUrlLabel:
      'The Dian Fossey Gorilla Fund is dedicated to protecting and studying endangered mountain gorillas. Visit their website to learn more about their crucial conservation work and how technology supports their mission.',
    caseStudyUrl: 'https://gorillafund.org',
  },
  {
    id: 'dare-to-share',
    title: 'Emergency Technical Support: Dare to Share',
    description:
      'Emergency technical support and Git workflow implementation for a critical platform transition.',
    image: '/case-studies/portfolio4.jpg',
    imageAlt: 'Emergency technical consulting',
    icons: ['GitBranch', 'LifeBuoy', 'Code'],
    features: [
      {
        icon: 'GitBranch',
        title: 'Version Control Setup',
        description:
          'Implemented Git workflow and Bitbucket best practices for the development team.',
      },
      {
        icon: 'Bug',
        title: 'Critical Bug Fixes',
        description:
          'Resolved JavaScript functionality issues and CSS styling bugs on the homepage.',
      },
      {
        icon: 'BookOpen',
        title: 'Documentation',
        description:
          'Created comprehensive Git workflow documentation and development guides.',
      },
      {
        icon: 'GraduationCap',
        title: 'Team Training',
        description:
          'Provided hands-on Git/Bitbucket training for the development team.',
      },
    ],
    stats: [
      {
        icon: 'Clock',
        value: '24h',
        label: 'Response Time',
      },
      {
        icon: 'GitPullRequest',
        value: '12+',
        label: 'Critical Fixes',
      },
      {
        icon: 'Users',
        value: '100%',
        label: 'Team Enabled',
      },
    ],
    caseStudyUrlLabel:
      'The Dare to Share organization is a national initiative that mobilizes Christian youth to share the Gospel. The website serves as a platform for information, resources, and community engagement. Check out the website to learn more about their mission and how you can get involved.',
    caseStudyUrl: 'https://daretoshare.org',
  },
  {
    id: 'room-in-the-inn-memphis',
    title: 'Nonprofit Impact: Room in the Inn Memphis',
    description:
      'Complete website redesign for a nonprofit organization providing shelter and support for homeless individuals.',
    image: '/case-studies/portfolio5.jpg',
    imageAlt: 'Room in the Inn Memphis website',
    icons: ['Heart', 'Users', 'Database'],
    features: [
      {
        icon: 'Users2',
        title: 'Collaborative Effort',
        description:
          'Part of a three-developer volunteer team working over one weekend at GiveCamp Memphis.',
      },
      {
        icon: 'Database',
        title: 'Content Migration',
        description:
          'Assisted with CMS content transfer and management implementation.',
      },
      {
        icon: 'Code2',
        title: 'Interactive Features',
        description:
          'Developed JavaScript functionality for dynamic website components.',
      },
      {
        icon: 'Heart',
        title: 'Community Impact',
        description:
          'Helped reduce operational costs, allowing more resources for their mission.',
      },
    ],
    stats: [
      {
        icon: 'Clock',
        value: '48h',
        label: 'Development Time',
      },
      {
        icon: 'DollarSign',
        value: '$15k+',
        label: 'Value Delivered',
      },
      {
        icon: 'Heart',
        value: '100%',
        label: 'Mission Support',
      },
    ],
    caseStudyUrlLabel:
      'Room in the Inn Memphis is a nonprofit organization that provides shelter and support for homeless individuals in Memphis, TN. They work to connect people with resources and services to help them get back on their feet. If you want to learn more about their mission and how you can help, check out their website.',
    caseStudyUrl: 'https://roomintheinn-memphis.org',
  },
  {
    id: 'business-operations-platform',
    title: 'Project Concept: Business Operations Platform',
    description:
      'A centralized web application designed to help businesses manage daily operations, organize information, and coordinate team activities.',
    image: '/case-studies/portfolio6.jpg',
    imageAlt: 'Business operations management dashboard',
    icons: ['LayoutDashboard', 'Users', 'Workflow'],
    features: [
      {
        icon: 'Users',
        title: 'Team Management',
        description:
          'A centralized workspace for organizing team members, assigning responsibilities, and managing access permissions.',
      },
      {
        icon: 'ClipboardList',
        title: 'Task & Project Tracking',
        description:
          'Tools for creating tasks, assigning work, tracking progress, and keeping project activities organized.',
      },
      {
        icon: 'BarChart3',
        title: 'Business Analytics',
        description:
          'Dashboard views that bring together operational data and project updates to support informed decisions.',
      },
      {
        icon: 'Workflow',
        title: 'Workflow Management',
        description:
          'Structured workflows that help teams coordinate processes, manage approvals, and reduce repetitive administrative work.',
      },
    ],
    stats: [
      {
        icon: 'Users',
        value: '50+',
        label: 'Team Members Supported',
      },
      {
        icon: 'ClipboardList',
        value: '500+',
        label: 'Tasks Managed',
      },
      {
        icon: 'Workflow',
        value: '20+',
        label: 'Workflow Templates',
      },
    ],
    caseStudyUrlLabel:
      'This illustrative project concept explores how a centralized business operations platform could help organizations manage teams, coordinate projects, track tasks, and monitor business activities. It demonstrates a potential application of custom software development, dashboard design, and workflow integration.',
    caseStudyUrl: '',
  },
  {
    id: 'global-talent-platform',
    title: 'TalentBridge: Global Talent Recruitment Platform',
    description:
      'A centralized recruitment platform designed to connect businesses with qualified professionals across international markets.',
    image: '/case-studies/portfolio7.jpg',
    imageAlt: 'Global talent recruitment dashboard',
    icons: ['Users', 'Globe', 'Briefcase'],
    features: [
      {
        icon: 'Users',
        title: 'Candidate Management',
        description:
          'Organized professional profiles with skills, qualifications, experience, and employment preferences.',
      },
      {
        icon: 'Search',
        title: 'Advanced Talent Search',
        description:
          'Search and filter candidates by technical skills, professional experience, and geographic location.',
      },
      {
        icon: 'Briefcase',
        title: 'Job Management',
        description:
          'Create job listings, organize applications, and monitor recruitment progress.',
      },
      {
        icon: 'MessageSquare',
        title: 'Recruitment Communication',
        description:
          'Coordinate communication between recruiters, candidates, and hiring organizations.',
      },
    ],
    stats: [
      { icon: 'Users', value: '8,500+', label: 'Candidate Profiles' },
      { icon: 'Briefcase', value: '320+', label: 'Job Listings' },
      { icon: 'Globe', value: '12', label: 'Markets Supported' },
    ],
    caseStudyUrlLabel:
      'Horizon Talent Group is a fictional recruitment company used to illustrate a global talent platform concept. The proposed solution brings together candidate management, job listings, talent search, and recruitment coordination in one centralized application.',
    caseStudyUrl: '',
  },
  {
    id: 'customer-relationship-platform',
    title: 'Northstar: Customer Relationship Management Platform',
    description:
      'A CRM solution designed to help businesses organize customer information, manage sales opportunities, and coordinate client relationships.',
    image: '/case-studies/portfolio8.jpg',
    imageAlt: 'Customer relationship management dashboard',
    icons: ['ContactRound', 'Handshake', 'ChartLine'],
    features: [
      {
        icon: 'ContactRound',
        title: 'Customer Database',
        description:
          'Maintain structured customer profiles, contact details, communication histories, and account information.',
      },
      {
        icon: 'ChartLine',
        title: 'Sales Pipeline',
        description:
          'Track prospects, manage sales opportunities, and monitor progress through different sales stages.',
      },
      {
        icon: 'Calendar',
        title: 'Follow-up Management',
        description:
          'Organize meetings, schedule follow-ups, and manage important customer interactions.',
      },
      {
        icon: 'FileText',
        title: 'Sales Reporting',
        description:
          'Generate reports covering customer activity, sales opportunities, and business development progress.',
      },
    ],
    stats: [
      { icon: 'ContactRound', value: '4,800+', label: 'Customer Records' },
      { icon: 'Briefcase', value: '620+', label: 'Sales Opportunities' },
      { icon: 'Users', value: '65', label: 'User Accounts' },
    ],
    caseStudyUrlLabel:
      'BluePeak Consulting Group is a fictional professional services company used to illustrate a CRM platform concept. The proposed solution organizes customer records, sales pipelines, follow-up activities, and business development reporting.',
    caseStudyUrl: '',
  },
  {
    id: 'business-operations-system',
    title: 'BluePeak: Business Operations Management System',
    description:
      'A business management application designed to centralize internal operations, team coordination, and organizational workflows.',
    image: '/case-studies/portfolio9.jpg',
    imageAlt: 'Business operations management dashboard',
    icons: ['LayoutDashboard', 'Users', 'Workflow'],
    features: [
      {
        icon: 'Users',
        title: 'Team Management',
        description:
          'Manage employee profiles, organizational roles, responsibilities, and access permissions.',
      },
      {
        icon: 'ClipboardList',
        title: 'Task Management',
        description:
          'Create tasks, assign responsibilities, establish deadlines, and monitor completion status.',
      },
      {
        icon: 'Workflow',
        title: 'Workflow Automation',
        description:
          'Organize approval processes, recurring activities, and cross-department workflows.',
      },
      {
        icon: 'BarChart3',
        title: 'Operations Dashboard',
        description:
          'Present operational information, project progress, and organizational activity in one interface.',
      },
    ],
    stats: [
      { icon: 'Users', value: '85', label: 'User Accounts' },
      { icon: 'ClipboardList', value: '2,400+', label: 'Tasks Managed' },
      { icon: 'Workflow', value: '32', label: 'Workflow Templates' },
    ],
    caseStudyUrlLabel:
      'Northstar Business Solutions is a fictional company used to illustrate a business operations platform concept. The proposed application combines team management, task tracking, workflow coordination, and operational reporting.',
    caseStudyUrl: '',
  },
  {
    id: 'project-collaboration-workspace',
    title: 'Vertex: Project Collaboration Workspace',
    description:
      'A collaborative project management platform designed to improve communication, task coordination, and project visibility across distributed teams.',
    image: '/case-studies/portfolio9.jpg',
    imageAlt: 'Project collaboration workspace dashboard',
    icons: ['FolderKanban', 'Users', 'Workflow'],
    features: [
      {
        icon: 'FolderKanban',
        title: 'Project Management',
        description:
          'Create projects, organize milestones, and manage activities through customizable project boards.',
      },
      {
        icon: 'Users',
        title: 'Team Coordination',
        description:
          'Assign project roles, distribute responsibilities, and coordinate work across departments.',
      },
      {
        icon: 'MessageSquare',
        title: 'Team Communication',
        description:
          'Keep project discussions, updates, and important information organized in one workspace.',
      },
      {
        icon: 'ChartLine',
        title: 'Progress Monitoring',
        description:
          'Track deadlines, task completion, project milestones, and overall delivery progress.',
      },
    ],
    stats: [
      { icon: 'FolderKanban', value: '75', label: 'Projects Managed' },
      { icon: 'Users', value: '150', label: 'Team Members' },
      { icon: 'Workflow', value: '24', label: 'Workflow Templates' },
    ],
    caseStudyUrlLabel:
      'Vertex Digital Partners is a fictional technology consulting company used to illustrate a project collaboration workspace concept. The proposed platform brings project management, team coordination, communication, and progress tracking together.',
    caseStudyUrl: '',
  },
  {
    id: 'business-intelligence-platform',
    title: 'Summit: Business Intelligence & Reporting Platform',
    description:
      'A data-driven platform designed to consolidate business information and transform operational data into interactive reports and dashboards.',
    image: '/case-studies/portfolio10.jpg',
    imageAlt: 'Business intelligence analytics dashboard',
    icons: ['BarChart3', 'Database', 'ChartLine'],
    features: [
      {
        icon: 'Database',
        title: 'Data Integration',
        description:
          'Connect information from multiple business systems and organize it within a centralized data environment.',
      },
      {
        icon: 'ChartLine',
        title: 'Interactive Analytics',
        description:
          'Explore business trends and performance indicators through interactive charts and visualizations.',
      },
      {
        icon: 'FileSpreadsheet',
        title: 'Custom Reporting',
        description:
          'Generate structured business reports using selected metrics and reporting criteria.',
      },
      {
        icon: 'LayoutDashboard',
        title: 'Executive Dashboard',
        description:
          'Present key performance indicators and business summaries through configurable dashboard views.',
      },
    ],
    stats: [
      { icon: 'Database', value: '12', label: 'Data Sources' },
      { icon: 'LayoutDashboard', value: '8', label: 'Dashboard Views' },
      { icon: 'FileText', value: '30', label: 'Report Templates' },
    ],
    caseStudyUrlLabel:
      'Summit Analytics Group is a fictional analytics company used to illustrate a business intelligence platform concept. The proposed solution focuses on data integration, interactive dashboards, and customizable business reporting.',
    caseStudyUrl: '',
  },
  {
    id: 'ecommerce-management-platform',
    title: 'Evercart: E-Commerce Management Platform',
    description:
      'An integrated e-commerce management solution designed to organize product catalogs, inventory, customer orders, and online retail operations.',
    image: '/case-studies/portfolio11.jpg',
    imageAlt: 'E-commerce management platform',
    icons: ['ShoppingCart', 'Package', 'BarChart3'],
    features: [
      {
        icon: 'Package',
        title: 'Product Catalog Management',
        description:
          'Organize product information, categories, descriptions, pricing, and availability.',
      },
      {
        icon: 'ShoppingCart',
        title: 'Order Management',
        description:
          'Manage customer orders, payment status, order fulfillment, and transaction records.',
      },
      {
        icon: 'Warehouse',
        title: 'Inventory Tracking',
        description:
          'Monitor inventory levels, product movement, and stock availability across locations.',
      },
      {
        icon: 'BarChart3',
        title: 'Sales Analytics',
        description:
          'Review sales activity, product performance, and order trends through reporting dashboards.',
      },
    ],
    stats: [
      { icon: 'Package', value: '3,500+', label: 'Product Records' },
      { icon: 'ShoppingCart', value: '1,200', label: 'Monthly Orders' },
      { icon: 'Warehouse', value: '4', label: 'Inventory Locations' },
    ],
    caseStudyUrlLabel:
      'Evercart Commerce is a fictional retail company used to illustrate an e-commerce management platform concept. The proposed application supports product administration, order processing, inventory tracking, and sales reporting.',
    caseStudyUrl: '',
  },
  {
    id: 'healthcare-appointment-system',
    title: 'WellSpring: Healthcare Appointment Management System',
    description:
      'A scheduling application designed to help healthcare providers coordinate appointments, manage availability, and organize patient communications.',
    image: '/case-studies/portfolio12.jpg',
    imageAlt: 'Healthcare appointment management dashboard',
    icons: ['Calendar', 'HeartPulse', 'Users'],
    features: [
      {
        icon: 'Calendar',
        title: 'Appointment Scheduling',
        description:
          'Manage provider availability, appointment requests, booking schedules, and cancellations.',
      },
      {
        icon: 'Users',
        title: 'Patient Administration',
        description:
          'Organize patient profiles and appointment-related information with appropriate access controls.',
      },
      {
        icon: 'Bell',
        title: 'Automated Notifications',
        description:
          'Provide appointment confirmations, reminders, and schedule updates.',
      },
      {
        icon: 'LayoutDashboard',
        title: 'Provider Dashboard',
        description:
          'Give healthcare providers an overview of schedules, appointments, and daily activities.',
      },
    ],
    stats: [
      { icon: 'Users', value: '35', label: 'Provider Accounts' },
      { icon: 'Calendar', value: '850', label: 'Monthly Appointments' },
      { icon: 'MapPin', value: '3', label: 'Scheduling Locations' },
    ],
    caseStudyUrlLabel:
      'WellSpring Care Network is a fictional healthcare organization used to illustrate an appointment management system concept. The proposed solution focuses on scheduling coordination, provider administration, and patient communication.',
    caseStudyUrl: '',
  },
  {
    id: 'learning-management-platform',
    title: 'BrightPath: Online Learning Management Platform',
    description:
      'A digital learning environment designed to help educational organizations manage courses, learning materials, assessments, and student progress.',
    image: '/case-studies/portfolio13.jpg',
    imageAlt: 'Online learning management dashboard',
    icons: ['GraduationCap', 'BookOpen', 'Monitor'],
    features: [
      {
        icon: 'BookOpen',
        title: 'Course Administration',
        description:
          'Create, organize, and maintain courses, lessons, and educational resources.',
      },
      {
        icon: 'Users',
        title: 'Learner Management',
        description:
          'Manage student profiles, course enrollments, and learning access.',
      },
      {
        icon: 'ClipboardCheck',
        title: 'Assessments & Quizzes',
        description:
          'Create assessments and organize learner evaluation activities.',
      },
      {
        icon: 'ChartLine',
        title: 'Learning Progress',
        description:
          'Monitor course completion, assessment results, and individual learning progress.',
      },
    ],
    stats: [
      { icon: 'Users', value: '1,500', label: 'Learner Accounts' },
      { icon: 'BookOpen', value: '85', label: 'Course Modules' },
      { icon: 'GraduationCap', value: '12', label: 'Learning Programs' },
    ],
    caseStudyUrlLabel:
      'BrightPath Learning Institute is a fictional educational organization used to illustrate an online learning management platform concept. The proposed application includes course administration, learner management, assessments, and progress tracking.',
    caseStudyUrl: '',
  },
  {
    id: 'logistics-inventory-system',
    title: 'TransBridge: Logistics & Inventory Management System',
    description:
      'A centralized logistics application designed to coordinate inventory, warehouse activities, shipment scheduling, and delivery operations.',
    image: '/case-studies/portfolio14.jpg',
    imageAlt: 'Logistics and inventory management dashboard',
    icons: ['Truck', 'Package', 'Warehouse'],
    features: [
      {
        icon: 'Package',
        title: 'Inventory Administration',
        description:
          'Track product quantities, stock movements, and warehouse inventory records.',
      },
      {
        icon: 'Truck',
        title: 'Shipment Coordination',
        description:
          'Organize shipment schedules, delivery assignments, and transportation records.',
      },
      {
        icon: 'MapPin',
        title: 'Delivery Tracking',
        description:
          'Monitor shipment status, delivery progress, and destination information.',
      },
      {
        icon: 'BarChart3',
        title: 'Operations Reporting',
        description:
          'Review warehouse activity, inventory levels, and logistics performance information.',
      },
    ],
    stats: [
      { icon: 'Package', value: '12,000+', label: 'Inventory Records' },
      { icon: 'Truck', value: '1,800', label: 'Monthly Shipments' },
      { icon: 'Warehouse', value: '5', label: 'Warehouse Locations' },
    ],
    caseStudyUrlLabel:
      'TransBridge Logistics is a fictional transportation company used to illustrate a logistics and inventory management system concept. The proposed platform covers warehouse administration, shipment coordination, delivery tracking, and operational reporting.',
    caseStudyUrl: '',
  },
] as const;

export const validatedCaseStudies = caseStudies;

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

export const caseStudyRoutes = caseStudies.map(
  (study): Partial<SiteMapRoute> => ({
    path: `/portfolio/${study.id}`,
    priority: 0.6,
    changeFrequency: 'monthly',
  })
);
