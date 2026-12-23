export type ProjectCategory =
  | 'SaaS Products'
  | 'Business Management Systems'
  | 'POS & Retail Technology'
  | 'Security Technology'
  | 'AI-Powered Solutions'
  | 'Concepts & Research'
  | 'Client Projects';

export type ProjectStatus =
  | 'Completed'
  | 'Deployed'
  | 'Test Deployment'
  | 'In Development'
  | 'Prototype'
  | 'Concept'
  | 'Client Project'
  | 'Status Pending Verification';

export type OwnershipType = 'Personal Product' | 'SamTeck Product' | 'Client Association' | 'Independent Concept';

export interface ProjectModule {
  title: string;
  description: string;
  verifiedState: string;
}

export interface ProjectVisual {
  id: string;
  title: string;
  caption: string;
  kind: 'architecture' | 'workflow' | 'interface-blueprint';
  layers: { label: string; detail: string }[];
}

export interface ProjectItem {
  slug: string;
  name: string;
  shortTitle: string;
  tagline?: string;
  categories: ProjectCategory[];
  ownership: OwnershipType;
  status: ProjectStatus;
  statusNote: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solutionSummary: string;
  objectives: string[];
  capabilities: ProjectModule[];
  userExperienceNote: string;
  architectureSummary: string;
  techStack: string[];
  role: string;
  futureDirection: string[];
  disclaimer?: string;
  liveUrl?: {
    url: string;
    label: string;
    isTestDeployment: boolean;
    requiresVerificationNote?: string;
  };
  bookingPathNote?: string;
  featured: boolean;
  visuals: ProjectVisual[];
}

export interface ClientWorkItem {
  id: string;
  clientName: string;
  projectType: string;
  description: string;
  websiteUrl?: string;
  verificationNote: string;
  permissionNote: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  classification: 'Languages & Frontend' | 'Backend & Runtime' | 'Data Layer' | 'Tooling & Deployment' | 'AI Systems' | 'Broader Disciplines';
  summary: string;
  items: { name: string; context: string }[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  kind: 'Employment' | 'Independent Work' | 'Entrepreneurship';
  dateLabel: string;
  summary: string;
  responsibilities: string[];
  skillsGained: string[];
  verificationNote?: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  focusAreas: string[];
  statusNote: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  businessValue: string;
  capabilities: string[];
  enquiryCategory: EnquiryCategory;
}

export type EnquiryCategory =
  | 'Software Development'
  | 'Website Development'
  | 'SaaS Partnerships'
  | 'Business Collaboration'
  | 'Employment Opportunities'
  | 'Technology Consulting'
  | 'General Enquiry';

export interface ContactChannel {
  id: 'email' | 'whatsapp' | 'linkedin' | 'github' | 'phone';
  label: string;
  value: string;
  href: string;
  configurationHint: string;
}
