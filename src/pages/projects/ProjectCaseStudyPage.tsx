import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ProjectSchematic,
  VisualLightbox,
} from '../../components/projects/ProjectSchematic';
import { Button } from '../../components/ui/Button';
import { projects } from '../../data/projects';
import { siteConfig } from '../../data/siteConfig';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { isSafeExternalUrl } from '../../lib/contactValidation';
import type { ProjectVisual } from '../../types/portfolio';
import { getProjectBySlug } from '../../utils/projectFilter';
import NotFoundPage from '../NotFoundPage';

interface ProjectCaseStudyPageProps {
  slug: string;
}

export default function ProjectCaseStudyPage({ slug }: ProjectCaseStudyPageProps) {
  const project = useMemo(() => getProjectBySlug(projects, slug), [slug]);
  const [lightboxVisual, setLightboxVisual] = useState<ProjectVisual | null>(null);

  const structuredData = useMemo(() => {
    if (!project) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': project.status === 'Concept' ? 'CreativeWork' : 'SoftwareApplication',
      name: project.name,
      description: project.shortDescription,
      applicationCategory: project.categories[0],
      author: {
        '@type': 'Person',
        name: siteConfig.fullName,
      },
    };
  }, [project]);

  useDocumentMeta({
    title: project
      ? `${project.name} — Case Study | ${siteConfig.fullName}`
      : `Project Not Found | ${siteConfig.fullName}`,
    description: project
      ? project.shortDescription
      : 'The requested project case study could not be found.',
    canonicalPath: `/projects/${slug}`,
    structuredData,
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];
  const hasSafeLiveUrl = project.liveUrl && isSafeExternalUrl(project.liveUrl.url);

  return (
    <div className="pt-[112px] pb-20 sm:pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Back link */}
        <div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-[#A7B5AF] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>
        </div>

        {/* Header */}
        <header className="space-y-5 pb-8 border-b border-[#1D3029]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#A7B5AF]">
            <span>{project.categories.join(' · ')}</span>
            <span aria-hidden="true" className="text-[#2A433A]">/</span>
            <span className="text-[#34D399] font-medium">{project.status}</span>
            <span aria-hidden="true" className="text-[#2A433A]">/</span>
            <span>{project.ownership}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
            {project.name}
          </h1>

          {project.tagline && (
            <p className="font-display text-lg font-semibold text-[#34D399]">
              “{project.tagline}”
            </p>
          )}

          <p className="text-base text-[#A7B5AF] leading-relaxed max-w-3xl">
            {project.overview}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {hasSafeLiveUrl && project.liveUrl && (
              <Button href={project.liveUrl.url} variant="primary" external>
                {project.liveUrl.label}
                <ExternalLink className="h-4 w-4" />
              </Button>
            )}
            <Button to="/contact" variant="secondary">
              Enquire About Similar Work
            </Button>
          </div>

          {project.liveUrl?.requiresVerificationNote && (
            <p className="text-xs text-[#7C8E86]">
              Note: {project.liveUrl.requiresVerificationNote}
            </p>
          )}
          {project.bookingPathNote && (
            <p className="text-xs text-[#7C8E86]">{project.bookingPathNote}</p>
          )}
        </header>

        {/* Disclaimer when required (ownership or concept) */}
        {project.disclaimer && (
          <div
            role="note"
            className="p-5 rounded-xl bg-[#0B1714] border border-[#2A433A] text-sm text-[#A7B5AF] leading-relaxed"
          >
            <strong className="text-white font-semibold block mb-1">Important Clarification</strong>
            {project.disclaimer}
          </div>
        )}

        {/* Diagrams / Visuals with Lightbox */}
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-white">
              System Diagrams
            </h2>
            <p className="text-xs text-[#7C8E86]">Select any diagram to expand</p>
          </div>
          <div className={`grid grid-cols-1 ${project.visuals.length > 1 ? 'md:grid-cols-2' : ''} gap-5`}>
            {project.visuals.map((visual) => (
              <div key={visual.id} className="space-y-2">
                <div className="min-h-[260px]">
                  <ProjectSchematic
                    visual={visual}
                    projectName={project.name}
                    onExpand={() => setLightboxVisual(visual)}
                  />
                </div>
                <p className="text-xs text-[#7C8E86] leading-relaxed">{visual.caption}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Problem & Solution */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#1D3029] pt-10">
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-white">Problem Statement</h2>
            <p className="text-sm sm:text-[15px] text-[#A7B5AF] leading-relaxed">
              {project.problemStatement}
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold text-white">
              {project.status === 'Concept' ? 'Proposed Approach' : 'Solution Direction'}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#A7B5AF] leading-relaxed">
              {project.solutionSummary}
            </p>
          </div>
        </section>

        {/* Objectives */}
        <section className="space-y-4 border-t border-[#1D3029] pt-10">
          <h2 className="font-display text-xl font-bold text-white">Product Objectives</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#A7B5AF]">
            {project.objectives.map((obj, idx) => (
              <li key={obj} className="flex items-start gap-3">
                <span className="text-[#34D399] font-semibold tabular-nums">
                  0{idx + 1}.
                </span>
                <span className="leading-relaxed">{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Core Modules / Capabilities */}
        <section className="space-y-5 border-t border-[#1D3029] pt-10">
          <h2 className="font-display text-xl font-bold text-white">
            Core Capabilities &amp; Verification State
          </h2>
          <div className="divide-y divide-[#1D3029] border-t border-b border-[#1D3029]">
            {project.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start"
              >
                <h3 className="sm:col-span-4 font-display text-sm font-bold text-white">
                  {cap.title}
                </h3>
                <p className="sm:col-span-5 text-sm text-[#A7B5AF] leading-relaxed">
                  {cap.description}
                </p>
                <p className="sm:col-span-3 text-xs font-medium text-[#34D399] sm:text-right">
                  {cap.verifiedState}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* UX, Architecture, Role & Tech Stack */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#1D3029] pt-10">
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-lg font-bold text-white">
                User Experience &amp; Interface
              </h2>
              <p className="text-sm text-[#A7B5AF] leading-relaxed">
                {project.userExperienceNote}
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-lg font-bold text-white">
                Technical Architecture
              </h2>
              <p className="text-sm text-[#A7B5AF] leading-relaxed">
                {project.architectureSummary}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-lg font-bold text-white">
                Role &amp; Contributions
              </h2>
              <p className="text-sm text-[#A7B5AF] leading-relaxed">{project.role}</p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-lg font-bold text-white">
                Technology Stack
              </h2>
              <p className="text-sm text-[#A7B5AF] leading-relaxed">
                {project.techStack.join(' · ')}
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-lg font-bold text-white">
                Current Status Summary
              </h2>
              <p className="text-sm text-[#34D399] font-medium">{project.status}</p>
              <p className="text-xs text-[#A7B5AF] leading-relaxed">{project.statusNote}</p>
            </div>
          </div>
        </section>

        {/* Future Direction */}
        <section className="space-y-4 border-t border-[#1D3029] pt-10">
          <h2 className="font-display text-xl font-bold text-white">
            Next Steps &amp; Future Direction
          </h2>
          <ul className="space-y-2.5 text-sm text-[#A7B5AF]">
            {project.futureDirection.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-[#34D399]">—</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Next Project Navigation */}
        {nextProject && (
          <div className="pt-10 border-t border-[#1D3029] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#7C8E86]">Next Case Study</p>
              <p className="font-display text-lg font-bold text-white mt-0.5">
                {nextProject.name}
              </p>
            </div>
            <Button to={`/projects/${nextProject.slug}`} variant="secondary">
              View Case Study
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <VisualLightbox
        visual={lightboxVisual}
        projectName={project.name}
        onClose={() => setLightboxVisual(null)}
      />
    </div>
  );
}
