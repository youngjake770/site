import { CaseStudy, SiteMapRoute } from './types';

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

export const caseStudyRoutes = caseStudies.map(
  (study): Partial<SiteMapRoute> => ({
    path: `/portfolio/${study.id}`,
    priority: 0.6,
    changeFrequency: 'monthly',
  })
);
