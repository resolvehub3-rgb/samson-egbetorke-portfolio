import {
  Brain,
  Code2,
  Database,
  Layers,
  Server,
  Wrench,
} from 'lucide-react';
import { Reveal } from '../components/ui/SectionHeader';
import { skillGroups } from '../data/portfolioContent';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const groupIcons: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  tooling: Wrench,
  ai: Brain,
  other: Layers,
};

export default function SkillsPage() {
  useDocumentMeta({
    title: `Skills & Technologies — ${siteConfig.fullName}`,
    description:
      'Technical skills and capabilities of Samson Egbetorke across frontend, backend, databases, deployment tools, AI integration, cybersecurity and design.',
    canonicalPath: '/skills',
  });

  return (
    <div className="pt-[112px] pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
            Skills &amp; Technologies
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Engineering Stack &amp; Technical Capabilities
          </h1>
          <p className="text-[15px] sm:text-base text-[#A7B5AF] leading-relaxed">
            Organized clearly across languages, frameworks, data infrastructure, AI workflows and broader disciplines. No invented proficiency percentages, arbitrary scores or unverified certifications.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[group.id] ?? Code2;
            return (
              <Reveal key={group.id} delay={idx * 0.04}>
                <section className="h-full p-6 sm:p-8 rounded-xl bg-[#101C18] border border-[#1D3029] flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#34D399]">
                        {group.classification}
                      </p>
                      <h2 className="font-display text-xl font-bold text-white">
                        {group.title}
                      </h2>
                    </div>
                    <div className="h-10 w-10 rounded-lg bg-[#07110F] border border-[#1D3029] flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-[#34D399]" strokeWidth={1.7} />
                    </div>
                  </div>

                  <p className="text-sm text-[#A7B5AF] leading-relaxed">
                    {group.summary}
                  </p>

                  <ul className="divide-y divide-[#1D3029] border-t border-[#1D3029] mt-auto">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                      >
                        <span className="text-sm font-semibold text-white">
                          {item.name}
                        </span>
                        <span className="text-xs text-[#A7B5AF] sm:text-right">
                          {item.context}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
