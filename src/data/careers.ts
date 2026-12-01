import { Career, Opportunity } from './types';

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

export const opportunities: Opportunity[] = [
  {
    id: 'business-development',
    title: 'VP of Business Development',
    level: 'Manager / Director',
    location: 'Worldwide',
    workType: 'On-site / Remote ',
    employmentType: 'Full-time',
    category: 'Business',
    icon: 'Handshake',
    description:
      'Build client relationships, identify new business opportunities, and support the growth of our IT staffing and consulting services.',
    compensation:
      'Negotiable based on experience, responsibilities, and engagement structure.',
    overview:
      "Help expand Open Heptagon's business network by developing client relationships, identifying new opportunities, and supporting the growth of our IT staffing and consulting services.",
    responsibilities: [
      'Identify and develop potential client relationships and business opportunities.',
      'Research target markets, industries, and prospective business partners.',
      'Build and maintain relationships with clients, partners, and stakeholders.',
      'Present company services and communicate their value to prospective clients.',
      'Coordinate with internal teams to understand client requirements and opportunities.',
      'Support proposal preparation, negotiations, and business development activities.',
      'Maintain an organized pipeline of prospects and follow-up activities.',
    ],
    requirements: [
      'Experience in business development, sales, account management, or a related field.',
      'Strong communication, presentation, and relationship-building skills.',
      'Ability to identify business opportunities and develop practical growth strategies.',
      'Professional written and spoken English.',
      'Ability to work independently in a remote and international environment.',
    ],
    niceToHave: [
      'Experience in IT staffing, technology consulting, or software services.',
      'An established professional network in the technology industry.',
      'Experience with international clients and business development.',
      'Familiarity with CRM systems and sales pipeline management.',
    ],
    benefits: [
      'Remote and flexible working arrangement.',
      'Opportunity to contribute to international business development.',
      'Performance-based compensation structure may be available.',
      'Opportunity to build long-term professional relationships.',
    ],
    applicationNote:
      'Please include a brief summary of your business development experience and relevant industry connections.',
    searchTerms: [
      'sales',
      'account management',
      'client relations',
      'business development',
    ],
  },

  {
    id: 'principle-software-engineer',
    title: 'Principle Software Engineer',
    level: 'principle / staff',
    location: 'California, United States (Remote or On-site)',
    workType: 'On-site / Remote',
    employmentType: 'Full-time',
    category: 'Technology',
    icon: 'Code2',
    description:
      'Design, develop, and improve software solutions while collaborating with teams to deliver reliable and scalable applications.',
    compensation:
      'Negotiable based on technical expertise, project scope, and engagement terms.',
    overview:
      'Contribute to software development projects by designing, implementing, and maintaining reliable applications. Work with project stakeholders to translate technical requirements into practical solutions.',
    responsibilities: [
      'Design, develop, and maintain scalable software applications.',
      'Translate business and technical requirements into implementation plans.',
      'Write clean, maintainable, and well-tested code.',
      'Participate in code reviews and technical discussions.',
      'Troubleshoot application issues and improve system performance.',
      'Collaborate with developers, designers, and project stakeholders.',
      'Contribute to technical documentation and development standards.',
    ],
    requirements: [
      'Strong professional experience in software development.',
      'Proficiency in one or more modern programming languages.',
      'Experience building and integrating APIs and application services.',
      'Understanding of software architecture, databases, and system design.',
      'Experience with version control and collaborative development workflows.',
      'Ability to communicate technical concepts clearly.',
    ],
    niceToHave: [
      'Experience with cloud platforms such as AWS, Azure, or Google Cloud.',
      'Experience with CI/CD, automated testing, and DevOps practices.',
      'Experience with distributed systems or large-scale applications.',
      'Experience working with international or distributed engineering teams.',
    ],
    benefits: [
      'Remote project collaboration.',
      'Opportunity to work on diverse software development projects.',
      'Flexible project-based engagement, subject to client requirements.',
      'Compensation aligned with experience and project responsibilities.',
    ],
    applicationNote:
      'Please include your primary technology stack, relevant projects, and links to your portfolio or GitHub profile if available.',
    searchTerms: [
      'software engineer',
      'backend',
      'frontend',
      'full-stack',
      'programming',
    ],
  },

  {
    id: 'it-operations-coordinator',
    title: 'IT & Operations Coordinator',
    level: 'Contract · Part-time',
    location: 'United States, Latin America',
    workType: 'Remote',
    employmentType: 'Independent Contractor · Part-time',
    category: 'Operations',
    icon: 'Settings',
    description:
      'Support daily IT and business operations through effective coordination, communication, and process management.',
    compensation:
      'Part-time compensation to be discussed based on experience, availability, and responsibilities.',
    overview:
      'Support the coordination of IT and business operations, helping maintain organized workflows, effective communication, and reliable day-to-day processes across a distributed team.',
    responsibilities: [
      'Coordinate routine IT and operational activities.',
      'Assist with internal documentation, records, and process organization.',
      'Support communication between team members, candidates, and business partners.',
      'Track assigned tasks, deadlines, and operational follow-ups.',
      'Assist with onboarding coordination and administrative workflows.',
      'Identify process gaps and suggest practical improvements.',
      'Provide general coordination support for ongoing business activities.',
    ],
    requirements: [
      'Strong organizational and time-management skills.',
      'Clear written and verbal communication skills.',
      'Comfortable using common business and collaboration tools.',
      'Ability to manage multiple tasks and follow established procedures.',
      'Reliable internet access and ability to work remotely.',
      'Professional English communication skills.',
      'Availability for a part-time working arrangement.',
    ],
    niceToHave: [
      'Experience in IT operations, project coordination, or business administration.',
      'Familiarity with Slack, Microsoft 365, Google Workspace, or project management tools.',
      'Experience supporting remote or international teams.',
      'Basic understanding of IT services and business workflows.',
      'Spanish or Portuguese language skills.',
    ],
    benefits: [
      'Remote part-time engagement.',
      'Flexible coordination within agreed working hours.',
      'Opportunity to gain experience in international IT operations.',
      'Potential for expanded responsibilities as business needs grow.',
    ],
    applicationNote:
      'Please indicate your country, time zone, weekly availability, and relevant coordination experience.',
    searchTerms: [
      'IT coordinator',
      'operations assistant',
      'administration',
      'project support',
    ],
  },

  {
    id: 'talent-partner',
    title: 'Talent Partner',
    level: 'Contract · Part-time',
    location: 'United States, Latin America & Europe',
    workType: 'Remote',
    employmentType: 'Independent Contractor · Part-time',
    category: 'Recruitment',
    icon: 'Users',
    description:
      'Connect qualified professionals with career opportunities while supporting candidate sourcing and recruitment activities.',
    compensation:
      'Referral and successful-placement incentives, with terms agreed in advance.',
    overview:
      'Help connect qualified professionals with career opportunities. Work with the recruitment team to identify candidates, build talent networks, and support communication throughout the recruitment process.',
    responsibilities: [
      'Identify and source potential candidates through professional networks and recruitment channels.',
      'Review candidate profiles and assess alignment with position requirements.',
      'Communicate with candidates about relevant opportunities.',
      'Coordinate candidate introductions and interview scheduling.',
      'Maintain accurate candidate information and recruitment records.',
      'Follow up with candidates and provide timely updates.',
      'Develop and maintain professional talent networks.',
    ],
    requirements: [
      'Strong interpersonal and communication skills.',
      'Ability to identify and engage qualified professionals.',
      'Good organizational and follow-up skills.',
      'Professional written and spoken English.',
      'Comfortable working independently in a remote environment.',
      'Interest in recruitment, talent acquisition, or human resources.',
    ],
    niceToHave: [
      'Previous experience in recruitment, sourcing, or talent acquisition.',
      'Experience recruiting technology or professional-services candidates.',
      'An established professional network in Latin America.',
      'Familiarity with LinkedIn and applicant tracking systems.',
      'Spanish or Portuguese language skills.',
    ],
    benefits: [
      'Remote, part-time contractor engagement.',
      'Flexible schedule based on recruitment activities.',
      'Referral and successful-placement incentives under agreed terms.',
      'Opportunity to develop an international professional network.',
    ],
    applicationNote:
      'Please describe your recruitment experience, professional network, country, and language capabilities.',
    searchTerms: [
      'talent acquisition',
      'recruiter',
      'sourcing',
      'candidate engagement',
    ],
  },

  {
    id: 'senior-software-engineer',
    title: 'Senior Software Engineer',
    level: 'Senior',
    location: 'United States, India, Parkistan, and other countries',
    workType: 'Remote',
    employmentType: 'Project-based / Contract',
    category: 'Software Development',
    icon: 'Code2',
    description:
      'Build and maintain modern web applications across frontend and backend technologies.',
    compensation:
      'Negotiable based on experience, technical skills, and project scope.',
    overview:
      'Develop and maintain web applications across frontend and backend technologies. Collaborate with project teams to deliver reliable, user-focused software solutions.',
    responsibilities: [
      'Build and maintain responsive web applications.',
      'Develop frontend interfaces and backend services.',
      'Design and integrate REST APIs and third-party services.',
      'Work with databases, application logic, and authentication systems.',
      'Write maintainable code and participate in code reviews.',
      'Identify and resolve technical issues.',
      'Collaborate with designers, developers, and project stakeholders.',
    ],
    requirements: [
      'Professional experience with full-stack web development.',
      'Experience with modern frontend frameworks such as React or Next.js.',
      'Experience with backend development and API integration.',
      'Working knowledge of relational or NoSQL databases.',
      'Understanding of Git and collaborative development practices.',
      'Ability to troubleshoot and deliver features independently.',
    ],
    niceToHave: [
      'Experience with TypeScript and Node.js.',
      'Experience with AWS, Azure, or Cloudflare.',
      'Knowledge of Docker and CI/CD pipelines.',
      'Experience with automated testing.',
      'Familiarity with performance optimization and application security.',
    ],
    benefits: [
      'Remote project opportunities.',
      'Exposure to different technologies and project environments.',
      'Flexible project-based engagement.',
      'Compensation based on skills and project requirements.',
    ],
    applicationNote:
      'Please list your frontend and backend technologies and include portfolio or GitHub links if available.',
    searchTerms: ['full-stack', 'frontend', 'backend', 'web development'],
  },

  {
    id: 'qa-automation-engineer',
    title: 'QA Automation Engineer',
    level: 'Mid-Senior',
    location: 'Worldwide',
    workType: 'Remote',
    employmentType: 'Project-based / Contract',
    category: 'Quality Engineering',
    icon: 'TestTube2',
    description:
      'Improve software quality through automated testing, defect analysis, and reliable quality assurance practices.',
    compensation:
      'Negotiable based on experience, automation expertise, and project scope.',
    overview:
      'Help ensure software quality and reliability by developing automated tests, identifying defects, and collaborating with engineering teams throughout the software development lifecycle.',
    responsibilities: [
      'Develop and maintain automated test scripts and frameworks.',
      'Create and execute test plans, test cases, and regression suites.',
      'Identify, document, and track software defects.',
      'Validate APIs, user interfaces, and application workflows.',
      'Collaborate with developers to investigate and resolve issues.',
      'Improve test coverage and quality assurance processes.',
      'Document testing results and communicate quality risks.',
    ],
    requirements: [
      'Professional experience in software quality assurance or test automation.',
      'Understanding of software testing methodologies and testing lifecycles.',
      'Experience with at least one programming or scripting language.',
      'Experience with automated testing tools and frameworks.',
      'Ability to document defects and communicate technical findings.',
      'Strong analytical and problem-solving skills.',
    ],
    niceToHave: [
      'Experience with Playwright, Cypress, Selenium, or similar tools.',
      'Experience with API testing tools such as Postman.',
      'Knowledge of CI/CD and automated test integration.',
      'Experience with performance or security testing.',
      'Experience working in Agile or Scrum teams.',
    ],
    benefits: [
      'Remote project collaboration.',
      'Opportunity to contribute to software quality initiatives.',
      'Flexible project-based engagement.',
      'Compensation based on experience and project scope.',
    ],
    applicationNote:
      'Please list your automation tools, programming languages, and examples of testing projects.',
    searchTerms: ['QA', 'testing', 'automation', 'quality assurance'],
  },

  {
    id: 'business-analyst',
    title: 'Business Analyst',
    level: 'Mid-Senior',
    location: 'Worldwide',
    workType: 'Remote',
    employmentType: 'Project-based / Contract',
    category: 'Technology Consulting',
    icon: 'ChartNoAxesCombined',
    description:
      'Translate business needs into clear requirements and practical solutions through analysis and stakeholder collaboration.',
    compensation:
      'Negotiable based on experience, project scope, and responsibilities.',
    overview:
      'Bridge business needs and technical implementation by gathering requirements, analyzing processes, and helping project teams define clear and practical solutions.',
    responsibilities: [
      'Gather, analyze, and document business requirements.',
      'Conduct stakeholder discussions and requirements workshops.',
      'Translate business needs into functional specifications and user stories.',
      'Analyze existing workflows and identify improvement opportunities.',
      'Work with technical teams to clarify requirements and acceptance criteria.',
      'Support solution validation and user acceptance testing.',
      'Maintain project documentation and requirements traceability.',
    ],
    requirements: [
      'Experience in business analysis, systems analysis, or technology consulting.',
      'Strong requirements-gathering and documentation skills.',
      'Ability to communicate with both business and technical stakeholders.',
      'Experience creating process flows, user stories, or functional specifications.',
      'Strong analytical and problem-solving abilities.',
      'Professional English communication skills.',
    ],
    niceToHave: [
      'Experience with Agile, Scrum, or other delivery methodologies.',
      'Familiarity with Jira, Confluence, or similar tools.',
      'Experience with data analysis, SQL, or reporting tools.',
      'Knowledge of software development lifecycles.',
      'Experience in enterprise or cross-functional projects.',
    ],
    benefits: [
      'Remote project opportunities.',
      'Exposure to different business domains and technology projects.',
      'Flexible project-based engagement.',
      'Compensation aligned with experience and project scope.',
    ],
    applicationNote:
      'Please highlight your experience with requirements gathering, stakeholder management, and business process analysis.',
    searchTerms: [
      'business analysis',
      'requirements',
      'consulting',
      'process analysis',
    ],
  },

  {
    id: 'project-coordinator',
    title: 'Project Coordinator',
    level: 'Mid-Level',
    location: 'Worldwide',
    workType: 'Remote',
    employmentType: 'Project-based / Contract',
    category: 'Project & Operations',
    icon: 'ClipboardList',
    description:
      'Support successful project delivery by coordinating schedules, tasks, documentation, and team communication.',
    compensation:
      'Negotiable based on experience, project responsibilities, and engagement terms.',
    overview:
      'Support project delivery by coordinating schedules, documentation, communication, and follow-up activities. Help ensure that project teams remain organized and aligned on priorities.',
    responsibilities: [
      'Coordinate project schedules, meetings, and follow-up activities.',
      'Track tasks, milestones, dependencies, and deadlines.',
      'Prepare meeting notes, status reports, and project documentation.',
      'Communicate updates and action items to relevant stakeholders.',
      'Assist with resource coordination and project administration.',
      'Identify schedule risks and escalate issues when appropriate.',
      'Support project managers and delivery teams with daily coordination.',
    ],
    requirements: [
      'Experience in project coordination, project administration, or operations.',
      'Strong organization and time-management skills.',
      'Clear written and verbal communication.',
      'Ability to track multiple tasks and deadlines.',
      'Comfortable working with remote and cross-functional teams.',
      'Professional English communication skills.',
    ],
    niceToHave: [
      'Experience with Jira, Asana, Trello, or similar tools.',
      'Knowledge of Agile or Scrum methodologies.',
      'Experience supporting software development projects.',
      'Familiarity with project reporting and documentation.',
      'Experience working with international teams.',
    ],
    benefits: [
      'Remote project engagement.',
      'Opportunity to support international project teams.',
      'Flexible engagement based on project needs.',
      'Compensation based on experience and responsibilities.',
    ],
    applicationNote:
      'Please describe the types of projects you have supported and the tools you have used.',
    searchTerms: [
      'project management',
      'coordination',
      'operations',
      'project support',
    ],
  },

  {
    id: 'technical-recruiter',
    title: 'Technical Recruiter',
    level: 'Mid-Level',
    location: 'Worldwide',
    workType: 'Remote',
    employmentType: 'Contract / Flexible engagement',
    category: 'Talent Acquisition',
    icon: 'Users',
    description:
      'Source and engage technology professionals while coordinating recruitment activities from initial screening through interviews.',
    compensation:
      'Negotiable; may include placement-based incentives depending on the engagement agreement.',
    overview:
      'Identify and engage technology professionals for current and future opportunities. Support the recruitment lifecycle from candidate sourcing and initial screening through interview coordination.',
    responsibilities: [
      'Source candidates for software engineering and other technology positions.',
      'Review resumes, LinkedIn profiles, and candidate qualifications.',
      'Conduct initial candidate conversations and screening.',
      'Assess candidate experience against job requirements.',
      'Coordinate interviews and maintain communication with candidates.',
      'Maintain organized candidate records and recruitment pipelines.',
      'Collaborate with hiring teams to understand role requirements.',
    ],
    requirements: [
      'Experience in technical recruiting, sourcing, or talent acquisition.',
      'Understanding of common technology roles and technical terminology.',
      'Strong candidate communication and relationship-building skills.',
      'Ability to evaluate professional backgrounds and relevant experience.',
      'Strong organization and follow-up skills.',
      'Professional English communication skills.',
    ],
    niceToHave: [
      'Experience recruiting software engineers, data professionals, or IT specialists.',
      'Experience with LinkedIn Recruiter or applicant tracking systems.',
      'Established candidate networks in technology communities.',
      'Experience recruiting across international markets.',
      'Spanish or Portuguese language skills.',
    ],
    benefits: [
      'Remote and flexible engagement.',
      'Opportunity to work with international technology candidates.',
      'Potential placement-based incentives under agreed terms.',
      'Opportunity to build long-term talent networks.',
    ],
    applicationNote:
      'Please include your technical recruiting experience, primary markets, sourcing tools, and language capabilities.',
    searchTerms: [
      'recruiting',
      'recruitment',
      'talent acquisition',
      'technical hiring',
    ],
  },
];

export const hiringStages = [
  {
    number: '01',
    title: 'Initial Call',
    duration: '20–30 minutes',
    description:
      'An introductory conversation about your background, experience, interests, and expectations.',
  },
  {
    number: '02',
    title: 'Hiring Manager Interview',
    duration: '10–15 minutes',
    description:
      'A focused discussion about the position, relevant experience, responsibilities, and team expectations.',
  },
  {
    number: '03',
    title: 'Final Interview',
    duration: 'Final stage',
    description:
      'A final conversation to evaluate mutual fit, discuss remaining questions, and review potential next steps.',
  },
];
