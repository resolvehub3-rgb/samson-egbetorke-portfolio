import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/ui/SectionHeader';
import { services } from '../data/portfolioContent';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ServicesPage() {
  useDocumentMeta({
    title: `Services — ${siteConfig.fullName}`,
    description:
      'Custom software development, SaaS product engineering, websites, AI integration, business management systems and UI/UX design services by Samson Egbetorke.',
    canonicalPath: '/services',
  });

  return (
    <div className="pt-[112px] pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
            Services
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Focused Engineering &amp; Digital Product Services
          </h1>
          <p className="text-[15px] sm:text-base text-[#A7B5AF] leading-relaxed">
            Available for freelance projects, product development collaborations, consulting and full-time or remote software opportunities. Scopes are tailored directly to project goals—no arbitrary pricing tiers or unsupported guarantees.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.04}>
              <article className="h-full p-6 sm:p-8 rounded-xl bg-[#101C18] border border-[#1D3029] flex flex-col gap-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#34D399] tabular-nums">
                    {service.index}. Service
                  </p>
                  <h2 className="font-display text-xl font-bold text-white">
                    {service.title}
                  </h2>
                </div>

                <p className="text-sm text-[#A7B5AF] leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-[#1D3029]">
                  <p className="text-xs font-medium text-white">Business Value</p>
                  <p className="text-xs text-[#A7B5AF] leading-relaxed">
                    {service.businessValue}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-[#A7B5AF]">
                  {service.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#34D399]">—</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4">
                  <Button
                    to={`/contact?category=${encodeURIComponent(service.enquiryCategory)}`}
                    variant="secondary"
                  >
                    Discuss This Service
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
