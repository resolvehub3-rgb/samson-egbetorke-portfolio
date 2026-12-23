import type { ContactChannel } from '../types/portfolio';

/**
 * CENTRALIZED OWNER-EDITABLE CONFIGURATION
 *
 * Replace empty strings with verified, approved details before final publication.
 * The public interface gracefully hides unconfigured links or clearly indicates
 * when an asset (such as the real portrait photograph or CV PDF) is pending upload.
 *
 * Company spelling rule: Always keep "SamTeck Technology Limited" exact.
 */
export const siteConfig = {
  fullName: 'Samson Egbetorke',
  professionalTitle: 'Software Developer | SaaS Builder | Technology Innovator',
  founderDesignation: 'Founder of SamTeck Technology Limited',
  companyName: 'SamTeck Technology Limited',
  location: 'Ghana',
  availabilityStatement: 'Open to professional opportunities',
  primaryTagline:
    'Building Intelligent Technology. Engineering Digital Solutions. Creating Impact.',
  philosophyStatement:
    'Every meaningful innovation begins with a problem worth solving. I believe in transforming ideas into practical technology that creates value and makes a measurable difference.',
  heroIntro:
    'I design and develop intelligent software solutions, scalable digital products and technology-driven systems that solve real-world problems.',

  // Preferred domain identity (confirm ownership & extension before setting canonical URL)
  preferredDomainIdentity: 'samson-egbetorke',
  siteUrl: 'https://samsonegbetorke.me', // [ADD CONFIRMED PRODUCTION URL, e.g. https://samson-egbetorke.com]

  // Real professional portrait photograph.
  portrait: {
    photoUrl: '/assets/aistudio/ceo_af393895.jpeg',
    alt: 'Professional portrait of Samson Egbetorke, Software Developer and Founder of SamTeck Technology Limited',
  },

  // Approved Curriculum Vitae PDF.
  // Place the approved PDF at /public/cv/samson-egbetorke-cv.pdf and set pdfUrl below.
  cv: {
    pdfUrl: '', // [ADD APPROVED CV PDF PATH, e.g. /cv/samson-egbetorke-cv.pdf]
    fileName: 'Samson-Egbetorke-CV.pdf',
    lastUpdatedNote: 'Pending approved CV document upload',
  },

  // Direct contact channels & social profiles.
  // Empty values are never rendered as broken links.
  contact: {
    email: 'samteckdigital@gmail.com', // [ADD VERIFIED EMAIL ADDRESS]
    whatsappNumber: '+233 594345424', // [ADD VERIFIED WHATSAPP NUMBER, digits with country code]
    phoneNumber: '059 434 5424', // [ADD VERIFIED PHONE NUMBER]
    linkedinUrl: '', // [ADD LINKEDIN PROFILE URL]
    githubUrl: 'https://github.com/resolvehub3-rgb', // [ADD GITHUB PROFILE URL]
  },

  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Skills', to: '/skills' },
    { label: 'Experience', to: '/experience' },
    { label: 'Services', to: '/services' },
    { label: 'Contact', to: '/contact' },
  ],
} as const;

export function getContactChannels(): ContactChannel[] {
  const email: string = siteConfig.contact.email;
  const whatsappNumber: string = siteConfig.contact.whatsappNumber;
  const linkedinUrl: string = siteConfig.contact.linkedinUrl;
  const githubUrl: string = siteConfig.contact.githubUrl;
  const phoneNumber: string = siteConfig.contact.phoneNumber;
  const cleanWa = whatsappNumber.replace(/[^\d]/g, '');

  return [
    {
      id: 'email',
      label: 'Email',
      value: email,
      href: email ? `mailto:${email}` : '',
      configurationHint: 'Configure siteConfig.contact.email with a verified email address.',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: whatsappNumber,
      href: cleanWa ? `https://wa.me/${cleanWa}` : '',
      configurationHint: 'Configure siteConfig.contact.whatsappNumber with country code.',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: linkedinUrl,
      href: linkedinUrl,
      configurationHint: 'Configure siteConfig.contact.linkedinUrl with profile URL.',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: githubUrl,
      href: githubUrl,
      configurationHint: 'Configure siteConfig.contact.githubUrl with profile URL.',
    },
    {
      id: 'phone',
      label: 'Telephone',
      value: phoneNumber,
      href: phoneNumber ? `tel:${phoneNumber.replace(/[^\d+]/g, '')}` : '',
      configurationHint: 'Configure siteConfig.contact.phoneNumber with a verified number.',
    },
  ];
}
