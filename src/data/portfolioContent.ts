import type {
  EducationItem,
  ExperienceItem,
  ServiceItem,
  SkillGroup,
} from '../types/portfolio';

export const journeyTimeline = [
  {
    phase: 'Early Curiosity & Visual Craft',
    title: 'Electronics Curiosity & Graphic Design Foundations',
    description:
      'Curiosity about how electronics and everyday technology work grew alongside a strong foundation in visual arts, graphic design and print communication.',
  },
  {
    phase: 'IT & Teaching',
    title: 'Formal ICT Foundations & Classroom Instruction',
    description:
      'Transitioned deeper into computing and information technology while sharing practical computer literacy and mathematics fundamentals with students.',
  },
  {
    phase: 'Software Engineering',
    title: 'Building Independent Systems & SaaS Products',
    description:
      'Shifted focus toward modern web engineering, SaaS architecture, relational databases, point-of-sale software and AI-assisted business applications.',
  },
  {
    phase: 'Entrepreneurship',
    title: 'Founder of SamTeck Technology Limited',
    description:
      'Focused on building practical, scalable software products aimed at solving real business and societal challenges in Ghana and across Africa.',
  },
];

export const aboutStorySections = [
  {
    id: 'background',
    title: 'Early Curiosity & Creative Foundations',
    paragraphs: [
      'My journey into technology started long before writing production code. Early curiosity about electronics, machines and how practical tools function naturally paired with a creative eye for layout, typography and visual problem-solving.',
      'Studying Visual Arts, Graphic Design and Elective ICT at Abor Senior High School reinforced the bridge between aesthetics and technical systems. Visual communication taught me how people actually read, interpret and interact with information—a lesson that still shapes every software interface I design today.',
    ],
  },
  {
    id: 'transition',
    title: 'Moving Into Information Technology & Software Development',
    paragraphs: [
      'Building on graphic design and print production experience, I pursued deeper training in computing and modern web development. Working through structured IT training and real-world environments strengthened my discipline around reliability, clear communication and solving practical operational issues.',
      'Over time, my focus expanded from visual presentation into end-to-end software engineering: frontend architectures, backend APIs, relational databases, cybersecurity awareness and practical AI integration.',
    ],
  },
  {
    id: 'entrepreneurship',
    title: 'Independent Products & Founder Identity',
    paragraphs: [
      'I founded SamTeck Technology Limited as a vehicle for turning real-world operational challenges into focused software products. Across business finance systems, security operations software, point-of-sale platforms and appointment booking workflows, the unifying theme is practical usefulness over hype.',
      'While this portfolio centers on me as an independent software developer, SaaS builder and technology innovator, building SamTeck Technology Limited reflects my commitment to long-term product ownership and engineering excellence.',
    ],
  },
];

export const longTermVisionItems = [
  'Build scalable software products grounded in everyday operational value.',
  'Solve real business and societal challenges through practical engineering.',
  'Contribute meaningfully to Ghana’s and Africa’s technological advancement.',
  'Develop useful and commercially viable digital products with strong fundamentals.',
  'Grow SamTeck Technology Limited into an internationally recognized technology company over time.',
];

export const educationItems: EducationItem[] = [
  {
    institution: 'Abor Senior High School',
    program: 'Visual Arts Programme',
    focusAreas: ['Visual Arts', 'Graphic Design', 'Elective ICT'],
    statusNote: 'Attendance dates not published until verified.',
  },
  {
    institution: 'IPMC Training College',
    program: 'Professional IT Training / Diploma',
    focusAreas: ['Information Technology Foundations', 'Practical Computing'],
    statusNote: 'Exact qualification title to be supplied and verified before final publication.',
  },
  {
    institution: 'Accra Institute of Technology',
    program: 'Bachelor of Science in Computer Science',
    focusAreas: ['Computer Science', 'Software Engineering Foundations'],
    statusNote: 'Currently pursuing — subject to confirmation before final publication.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    classification: 'Languages & Frontend',
    summary: 'Building responsive, accessible web interfaces with structured TypeScript component architecture.',
    items: [
      { name: 'HTML', context: 'Semantic markup & accessible document structure' },
      { name: 'CSS', context: 'Responsive layouts, visual hierarchy & modern Tailwind systems' },
      { name: 'JavaScript', context: 'Interactive web behavior & asynchronous workflows' },
      { name: 'TypeScript', context: 'Type-safe frontend and API engineering' },
      { name: 'React', context: 'Modular single-page and multi-route applications' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    classification: 'Backend & Runtime',
    summary: 'Server-side application logic, validation, API endpoints and workflow automation.',
    items: [
      { name: 'Python', context: 'Scripting, backend workflows & data-oriented tasks' },
      { name: 'Node.js', context: 'API routes, Express servers & JavaScript tooling' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Data Platforms',
    classification: 'Data Layer',
    summary: 'Structured relational modeling for business management and SaaS applications.',
    items: [
      { name: 'PostgreSQL', context: 'Relational schema design & transactional integrity' },
      { name: 'Supabase', context: 'Managed Postgres platform & application services' },
      { name: 'Neon', context: 'Serverless PostgreSQL workflows' },
    ],
  },
  {
    id: 'tooling',
    title: 'Deployment & Development Tools',
    classification: 'Tooling & Deployment',
    summary: 'Modern version control, dependency management and production web deployment workflows.',
    items: [
      { name: 'Vercel', context: 'Web hosting, routing rewrites & serverless endpoints' },
      { name: 'Git', context: 'Structured version control & change tracking' },
      { name: 'GitHub', context: 'Repository collaboration & source management' },
      { name: 'pnpm', context: 'Fast, deterministic package management' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Intelligent Systems',
    classification: 'AI Systems',
    summary: 'Incorporating practical AI capabilities into user-facing software and business workflows.',
    items: [
      { name: 'AI Integration', context: 'Connecting intelligent APIs cleanly through server boundaries' },
      { name: 'AI-Powered Application Development', context: 'Designing software enhanced by generative and assistive features' },
      { name: 'AI-Assisted Product Workflows', context: 'Reducing manual administrative friction in business tools' },
      { name: 'Google AI Studio', context: 'Rapid prototyping and exploration of AI workflows where relevant' },
    ],
  },
  {
    id: 'other',
    title: 'Other Technical & Creative Areas',
    classification: 'Broader Disciplines',
    summary: 'Cross-disciplinary strengths bridging engineering reliability, communication and visual clarity.',
    items: [
      { name: 'Cybersecurity', context: 'Input validation, secret protection & security-minded architecture' },
      { name: 'Computer Networking', context: 'Foundational connectivity & systems understanding' },
      { name: 'Data Analysis', context: 'Interpreting structured records to support practical decisions' },
      { name: 'Graphic Design', context: 'Print & digital composition grounded in visual hierarchy' },
      { name: 'Visual Communication', context: 'Translating complex concepts into clear visual artifacts' },
      { name: 'UI/UX Design', context: 'Human-centered workflows, readability & interface consistency' },
    ],
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: 'samteck-founder',
    title: 'Founder',
    organization: 'SamTeck Technology Limited',
    kind: 'Entrepreneurship',
    dateLabel: '2019 - Present',
    summary:
      'Leading product vision, technical direction and software development initiatives focused on practical digital systems for businesses and everyday operations.',
    responsibilities: [
      'Defining product architecture across SaaS, business management, POS and security operations concepts.',
      'Designing user-centered interfaces and end-to-end technical workflows.',
      'Exploring scalable, commercially viable digital solutions aligned with real-world needs.',
    ],
    skillsGained: ['Product Strategy', 'Full-Stack Architecture', 'Entrepreneurial Execution', 'Technical Leadership'],
  },
  {
    id: 'independent-dev',
    title: 'Independent Software Developer & Product Builder',
    organization: 'Independent / Client & Product Projects',
    kind: 'Independent Work',
    dateLabel: 'Current',
    summary:
      'Self-directed software engineering and selective client website engagements distinct from formal salaried employment.',
    responsibilities: [
      'Designing and building web applications using React, TypeScript, Node.js and PostgreSQL.',
      'Prototyping retail POS workflows, booking flows, financial systems and non-clinical wayfinding concepts.',
      'Collaborating on client web presence work where authorized.',
    ],
    skillsGained: ['React & TypeScript', 'Relational Data Modeling', 'UI/UX Systems', 'Deployment Engineering'],
  },
  {
    id: 'virgin-school',
    title: 'ICT & Mathematics Instructor',
    organization: 'Virgin Proprietary School',
    kind: 'Employment',
    dateLabel: '2024 - Present',
    summary:
      'Classroom instruction building foundational computing literacy and quantitative problem-solving skills.',
    responsibilities: [
      'Computing instruction from Basic 4 to JHS 3.',
      'Basic 6 Mathematics instruction.',
    ],
    skillsGained: ['Technical Communication', 'Structured Curriculum Delivery', 'Mentorship', 'Analytical Thinking'],
  },
  {
    id: 'elegance-innovations',
    title: 'Graphic Design & Printing',
    organization: 'Elegance Innovations, Osu',
    kind: 'Employment',
    dateLabel: '2024 - 2025',
    summary:
      'Hands-on creative and production experience translating client briefs into print-ready visual materials.',
    responsibilities: [
      'Graphic design layout and print preparation.',
      'Visual communication supporting commercial client requests.',
    ],
    skillsGained: ['Visual Hierarchy', 'Print Production', 'Client Requirements', 'Attention to Detail'],
  },
  {
    id: 'zen-staff',
    title: 'Staff Member',
    organization: 'ZEN',
    kind: 'Employment',
    dateLabel: 'Staff 2021 - Present',
    summary:
      'Professional employment experience contributing to day-to-day operations, teamwork and disciplined service delivery within the organization.',
    responsibilities: [
      'Specific role responsibilities to be confirmed and supplied before publication.',
    ],
    skillsGained: ['Operational Discipline', 'Teamwork', 'Professional Conduct'],
  },
  {
    id: 'construction-support',
    title: 'Construction Support Work',
    organization: 'Field Experience',
    kind: 'Employment',
    dateLabel: '2016 - 2019',
    summary:
      'Practical hands-on construction support experience reflecting resilience, teamwork and structured physical problem-solving.',
    responsibilities: [
      'Exact description and dates to be confirmed by owner prior to final publication.',
    ],
    skillsGained: ['Teamwork', 'Practical Resilience', 'Work Ethic'],
  },
];

export const services: ServiceItem[] = [
  {
    id: 'custom-software',
    index: '01',
    title: 'Custom Software Development',
    description:
      'Tailored web applications designed around your actual operational requirements, internal workflows and long-term maintainability.',
    businessValue:
      'Replace fragmented manual processes with purpose-built software aligned to how your team genuinely operates.',
    capabilities: [
      'Frontend & backend engineering',
      'Workflow automation & dashboards',
      'API design & database modeling',
      'Responsive cross-device interfaces',
    ],
    enquiryCategory: 'Software Development',
  },
  {
    id: 'saas-development',
    index: '02',
    title: 'SaaS Product Development',
    description:
      'Product design and full-stack engineering for multi-tenant software-as-a-service platforms moving from concept toward pilot testing.',
    businessValue:
      'Turn validated product ideas into structured, scalable software foundations ready for iterative user feedback.',
    capabilities: [
      'MVP architecture & roadmapping',
      'Multi-tenant data foundations',
      'Owner & operational dashboard design',
      'Deployment pipeline preparation',
    ],
    enquiryCategory: 'SaaS Partnerships',
  },
  {
    id: 'website-development',
    index: '03',
    title: 'Website Development',
    description:
      'Fast, responsive, search-friendly websites for professionals, organizations and growing businesses.',
    businessValue:
      'Establish a credible digital presence that communicates value clearly on desktop and mobile devices.',
    capabilities: [
      'Multi-page modern React websites',
      'Mobile-first responsive engineering',
      'Technical SEO & structured metadata',
      'Accessible contact form integration',
    ],
    enquiryCategory: 'Website Development',
  },
  {
    id: 'ai-integration',
    index: '04',
    title: 'AI Integration & Automation',
    description:
      'Practical integration of modern AI capabilities into applications and operational workflows behind secure server boundaries.',
    businessValue:
      'Streamline repetitive tasks and augment decision support without exposing sensitive credentials or over-engineering.',
    capabilities: [
      'Server-side AI API integration',
      'AI-assisted operational workflows',
      'Structured prompt & validation flows',
      'Practical automation prototyping',
    ],
    enquiryCategory: 'Software Development',
  },
  {
    id: 'business-systems',
    index: '05',
    title: 'Business Management Systems',
    description:
      'Structured software supporting invoicing, inventory visibility, point-of-sale activity, bookings and multi-branch operations.',
    businessValue:
      'Improve record accuracy and give owners a clearer view of everyday business performance.',
    capabilities: [
      'POS & retail workflow software',
      'Inventory & catalog tracking',
      'Booking & appointment systems',
      'Financial & operational record systems',
    ],
    enquiryCategory: 'Business Collaboration',
  },
  {
    id: 'ui-ux-design',
    index: '06',
    title: 'UI/UX & Graphic Design',
    description:
      'Interface design, layout systems and visual communication grounded in real graphic design and print foundations.',
    businessValue:
      'Ensure products look cohesive, communicate clearly and feel straightforward for everyday users.',
    capabilities: [
      'Interface architecture & wireframing',
      'Responsive component design systems',
      'Visual identity & presentation clarity',
      'Usability & accessibility review',
    ],
    enquiryCategory: 'General Enquiry',
  },
  {
    id: 'tech-security',
    index: '07',
    title: 'Technology & Security Solutions',
    description:
      'Software and technology consulting supporting security operations workflows, networking fundamentals and secure web engineering.',
    businessValue:
      'Build with sensible security boundaries, reliable input validation and operational clarity from day one.',
    capabilities: [
      'Security operations software concepts',
      'Secure form & API validation patterns',
      'Technical systems consulting',
      'Networking & digital infrastructure guidance',
    ],
    enquiryCategory: 'Technology Consulting',
  },
];
