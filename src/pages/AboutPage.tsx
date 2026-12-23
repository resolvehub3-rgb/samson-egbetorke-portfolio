import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { PortraitFrame } from '../components/ui/PortraitFrame';
import { Reveal } from '../components/ui/SectionHeader';
import {
  aboutStorySections,
  educationItems,
  journeyTimeline,
  longTermVisionItems,
} from '../data/portfolioContent';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function AboutPage() {
  useDocumentMeta({
    title: `About — ${siteConfig.fullName}`,
    description:
      'Learn about Samson Egbetorke’s background, creative foundations, education, software engineering journey and long-term vision as Founder of SamTeck Technology Limited.',
    canonicalPath: '/about',
  });

  return (
    <div className="pt-[112px] pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        {/* Intro Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
              About Me
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Turning practical curiosity into dependable digital systems.
            </h1>
            <p className="text-base text-[#A7B5AF] leading-relaxed">
              I am <strong className="text-white font-semibold">{siteConfig.fullName}</strong>, a {siteConfig.professionalTitle} based in {siteConfig.location}, and the {siteConfig.founderDesignation}.
            </p>
            <p className="text-[15px] text-[#A7B5AF] leading-relaxed">
              My path into software engineering bridges hands-on creativity, visual communication, classroom teaching and modern product engineering. Rather than chasing fleeting technology trends, I focus on understanding real operational problems and building clear, maintainable tools around them.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button to="/projects" variant="primary">
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/experience" variant="secondary">
                Professional Experience
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 max-w-sm lg:max-w-none lg:w-full lg:pl-8">
            <PortraitFrame />
          </div>
        </section>

        {/* Philosophy Statement */}
        <Reveal>
          <section className="border-t border-b border-[#1D3029] py-12 sm:py-14">
            <p className="text-xs font-medium uppercase tracking-wider text-[#34D399] mb-4">
              Professional Philosophy
            </p>
            <blockquote className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-white leading-snug max-w-4xl">
              “{siteConfig.philosophyStatement}”
            </blockquote>
          </section>
        </Reveal>

        {/* Biography Narrative */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-bold text-white sticky top-28">
              Background &amp; Progression
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-12">
            {aboutStorySections.map((sec) => (
              <Reveal key={sec.id}>
                <div className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-white">
                    {sec.title}
                  </h3>
                  {sec.paragraphs.map((para) => (
                    <p key={para.slice(0, 24)} className="text-[15px] text-[#A7B5AF] leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Development Timeline */}
        <section className="space-y-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#34D399] mb-2">
              Milestones
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Development Timeline
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {journeyTimeline.map((item, idx) => (
              <div
                key={item.phase}
                className="p-6 rounded-xl bg-[#101C18] border border-[#1D3029] space-y-3"
              >
                <p className="text-xs font-semibold text-[#34D399] tabular-nums">
                  0{idx + 1}. {item.phase}
                </p>
                <h3 className="font-display text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A7B5AF] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#34D399] mb-2">
              Academic Foundation
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Education &amp; Professional Training
            </h2>
            <p className="text-sm text-[#A7B5AF] mt-2 max-w-2xl">
              Dates, awards and exact pending qualification titles are intentionally omitted until formally verified.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationItems.map((edu) => (
              <article
                key={edu.institution}
                className="p-6 rounded-xl bg-[#101C18] border border-[#1D3029] flex flex-col gap-4"
              >
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-white leading-snug">
                    {edu.institution}
                  </h3>
                  <p className="text-sm font-medium text-[#34D399]">{edu.program}</p>
                </div>
                <p className="text-sm text-[#A7B5AF] leading-relaxed">
                  {edu.focusAreas.join(' · ')}
                </p>
                <p className="text-xs text-[#7C8E86] mt-auto pt-3 border-t border-[#1D3029]">
                  {edu.statusNote}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Long-term Vision */}
        <section className="rounded-xl bg-[#101C18] border border-[#1D3029] p-8 sm:p-10 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
              Looking Forward
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Long-Term Vision
            </h2>
            <p className="text-sm text-[#A7B5AF]">
              These represent ongoing ambitions and direction—not completed milestones.
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#A7B5AF]">
            {longTermVisionItems.map((item, idx) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-[#34D399] font-semibold tabular-nums">
                  0{idx + 1}.
                </span>
                <span className="leading-relaxed text-white/90">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
