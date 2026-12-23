import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { getContactChannels, siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  ALLOWED_ENQUIRY_CATEGORIES,
  isSafeExternalUrl,
  validateContactSubmission,
} from '../lib/contactValidation';

const channelIcons = {
  email: Mail,
  whatsapp: MessageSquare,
  linkedin: Linkedin,
  github: Github,
  phone: Phone,
};

interface SubmissionState {
  status: 'idle' | 'submitting' | 'sent' | 'unconfigured' | 'error';
  message: string;
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = (() => {
    const requested = searchParams.get('category') ?? '';
    return ALLOWED_ENQUIRY_CATEGORIES.includes(requested as (typeof ALLOWED_ENQUIRY_CATEGORIES)[number])
      ? requested
      : 'Software Development';
  })();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: 'idle',
    message: '',
  });

  useDocumentMeta({
    title: `Contact — ${siteConfig.fullName}`,
    description:
      'Get in touch with Samson Egbetorke for software development, SaaS partnerships, website development, consulting or employment opportunities.',
    canonicalPath: '/contact',
  });

  const channels = getContactChannels();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submission.status === 'submitting') return;

    const result = validateContactSubmission({
      fullName,
      email,
      phone,
      category,
      subject,
      message,
      website,
    });

    if (result.isSpam) {
      setSubmission({
        status: 'error',
        message: 'Submission could not be processed.',
      });
      return;
    }

    if (!result.valid) {
      setFieldErrors(result.errors);
      setSubmission({
        status: 'error',
        message: 'Please review the highlighted fields and try again.',
      });
      return;
    }

    setFieldErrors({});
    setSubmission({ status: 'submitting', message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          category,
          subject,
          message,
          website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setFieldErrors(data.errors);
        }
        if (response.status === 503 && data?.code === 'EMAIL_PROVIDER_NOT_CONFIGURED') {
          setSubmission({
            status: 'unconfigured',
            message:
              data.error ||
              'Your enquiry passed validation, but Gmail SMTP is not yet configured on the server. Add GMAIL_USER and GMAIL_APP_PASSWORD (and optionally CONTACT_TO_EMAIL) to enable sending.',
          });
          return;
        }
        setSubmission({
          status: 'error',
          message:
            data?.error ||
            'Unable to send your message right now. Please try again shortly.',
        });
        return;
      }

      setSubmission({
        status: 'sent',
        message:
          data?.message ||
          'Your message has been delivered successfully. Thank you for reaching out.',
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch {
      setSubmission({
        status: 'error',
        message:
          'A network error occurred while submitting your enquiry. Please check your connection and try again.',
      });
    }
  };

  return (
    <div className="pt-[112px] pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
            Contact
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Let’s Build Something Meaningful.
          </h1>
          <p className="text-[15px] sm:text-base text-[#A7B5AF] leading-relaxed">
            Whether you have a software idea, a business challenge, a collaboration opportunity or a technology project, I would be glad to hear from you.
          </p>
          <p className="text-sm font-medium text-white pt-1">
            Open to all professional opportunities — freelance projects, remote employment, partnerships, consulting and product development.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#101C18] border border-[#1D3029]">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block text-xs font-medium text-white">
                    Full Name <span className="text-[#34D399]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#07110F] border border-[#2A433A] rounded-lg text-white placeholder-[#7C8E86] focus:border-[#34D399] focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p id="fullName-error" className="text-xs text-rose-300" role="alert">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-medium text-white">
                    Email Address <span className="text-[#34D399]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#07110F] border border-[#2A433A] rounded-lg text-white placeholder-[#7C8E86] focus:border-[#34D399] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p id="email-error" className="text-xs text-rose-300" role="alert">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-xs font-medium text-white">
                    Phone Number <span className="text-[#7C8E86]">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
                    placeholder="+233 ..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#07110F] border border-[#2A433A] rounded-lg text-white placeholder-[#7C8E86] focus:border-[#34D399] focus:outline-none"
                  />
                  {fieldErrors.phone && (
                    <p id="phone-error" className="text-xs text-rose-300" role="alert">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="category" className="block text-xs font-medium text-white">
                    Enquiry Category <span className="text-[#34D399]">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.category)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#07110F] border border-[#2A433A] rounded-lg text-white focus:border-[#34D399] focus:outline-none"
                  >
                    {ALLOWED_ENQUIRY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.category && (
                    <p className="text-xs text-rose-300" role="alert">
                      {fieldErrors.category}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="block text-xs font-medium text-white">
                  Subject <span className="text-[#34D399]">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'subject-error' : undefined}
                  placeholder="Brief summary of your enquiry"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#07110F] border border-[#2A433A] rounded-lg text-white placeholder-[#7C8E86] focus:border-[#34D399] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p id="subject-error" className="text-xs text-rose-300" role="alert">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-medium text-white">
                  Message <span className="text-[#34D399]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                  placeholder="Share context about your project, timeline or opportunity..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#07110F] border border-[#2A433A] rounded-lg text-white placeholder-[#7C8E86] focus:border-[#34D399] focus:outline-none resize-y"
                />
                {fieldErrors.message && (
                  <p id="message-error" className="text-xs text-rose-300" role="alert">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {submission.status === 'sent' && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-[#064E3B]/35 border border-[#34D399]/50 flex items-start gap-3 text-sm text-white"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#34D399] shrink-0 mt-0.5" />
                  <p>{submission.message}</p>
                </div>
              )}

              {submission.status === 'unconfigured' && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-[#07110F] border border-[#2A433A] flex items-start gap-3 text-sm text-[#A7B5AF]"
                >
                  <AlertCircle className="h-5 w-5 text-[#34D399] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong className="text-white block mb-0.5">Email Provider Setup Required</strong>
                    {submission.message}
                  </p>
                </div>
              )}

              {submission.status === 'error' && submission.message && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-rose-950/35 border border-rose-500/40 flex items-start gap-3 text-sm text-rose-200"
                >
                  <AlertCircle className="h-5 w-5 text-rose-300 shrink-0 mt-0.5" />
                  <p>{submission.message}</p>
                </div>
              )}

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={submission.status === 'submitting'}
                >
                  <Send className="h-4 w-4" />
                  {submission.status === 'submitting' ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </div>

          {/* Direct Channels Column */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-xl bg-[#101C18] border border-[#1D3029] space-y-5">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  Other Contact Channels
                </h2>
                <p className="text-xs text-[#A7B5AF] mt-1 leading-relaxed">
                  Only verified, configured details are linked publicly. No fabricated addresses or phone numbers are displayed.
                </p>
              </div>

              <ul className="divide-y divide-[#1D3029] border-t border-b border-[#1D3029]">
                {channels.map((ch) => {
                  const Icon = channelIcons[ch.id];
                  const hasValidHref =
                    ch.href &&
                    (ch.href.startsWith('mailto:') ||
                      ch.href.startsWith('tel:') ||
                      isSafeExternalUrl(ch.href));

                  return (
                    <li key={ch.id} className="py-4 flex items-start gap-3.5">
                      <div className="h-9 w-9 rounded-lg bg-[#07110F] border border-[#1D3029] flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-[#34D399]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white">{ch.label}</p>
                        {hasValidHref ? (
                          <a
                            href={ch.href}
                            target={ch.href.startsWith('http') ? '_blank' : undefined}
                            rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 text-xs text-[#34D399] hover:text-white transition-colors mt-0.5 break-all"
                          >
                            {ch.value}
                            {ch.href.startsWith('http') && <ExternalLink className="h-3 w-3 shrink-0" />}
                          </a>
                        ) : (
                          <p className="text-xs text-[#7C8E86] mt-0.5">
                            Pending owner verification &amp; setup.
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
