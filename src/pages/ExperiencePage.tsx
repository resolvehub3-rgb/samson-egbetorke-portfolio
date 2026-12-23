import { Reveal } from '../components/ui/SectionHeader';
import { experienceItems } from '../data/portfolioContent';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function ExperiencePage() {
  useDocumentMeta({
    title: `Experience — ${siteConfig.fullName}`,
    description:
      'Professional journey, entrepreneurship, independent software development, teaching and design background of Samson Egbetorke.',
    canonicalPath: '/experience',
  });

  return (
    <div className="pt-[112px] pb-20 sm:pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
            Professional Experience
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Career Journey &amp; Practical Foundations
          </h1>
          <p className="text-[15px] sm:text-base text-[#A7B5AF] leading-relaxed">
            Distinguishing entrepreneurship, independent product development and formal employment. Exact dates and pending role details are withheld until supplied and confirmed.
          </p>
        </header>

        <div className="divide-y divide-[#1D3029] border-t border-b border-[#1D3029]">
          {experienceItems.map((entry, idx) => (
            <Reveal key={entry.id} delay={idx * 0.04}>
              <article className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
                <div className="md:col-span-4 space-y-1.5">
                  <p className="text-xs font-medium text-[#34D399]">
                    {entry.kind}
                  </p>
                  <p className="text-xs text-[#7C8E86]">{entry.dateLabel}</p>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      {entry.title}
                    </h2>
                    <p className="text-sm font-medium text-[#A7B5AF] mt-1">
                      {entry.organization}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#A7B5AF] leading-relaxed">
                    {entry.summary}
                  </p>

                  <ul className="space-y-2 text-sm text-[#A7B5AF]">
                    {entry.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="text-[#34D399]">—</span>
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-[#7C8E86] pt-1">
                    Skills gained: {entry.skillsGained.join(' · ')}
                  </p>

                  {entry.verificationNote && (
                    <p className="text-xs text-[#7C8E86] italic">
                      Note: {entry.verificationNote}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
