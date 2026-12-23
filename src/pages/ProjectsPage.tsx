import { ExternalLink } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/projects/ProjectCard';
import { Button } from '../components/ui/Button';
import { clientWorkItems, projectCategories, projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { isSafeExternalUrl } from '../lib/contactValidation';
import type { ProjectCategory } from '../types/portfolio';
import {
  countProjectsInCategory,
  filterProjectsByCategory,
} from '../utils/projectFilter';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  useDocumentMeta({
    title: `Projects — ${siteConfig.fullName}`,
    description:
      'Explore software engineering projects, SaaS product initiatives, retail POS systems, security technology concepts and client work by Samson Egbetorke.',
    canonicalPath: '/projects',
  });

  const filtered = useMemo(
    () => filterProjectsByCategory(projects, selectedCategory),
    [selectedCategory],
  );

  return (
    <div className="pt-[112px] pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
            Portfolio
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Projects &amp; Case Studies
          </h1>
          <p className="text-[15px] sm:text-base text-[#A7B5AF] leading-relaxed">
            A structured showcase spanning business management platforms, security operations, retail POS systems and independent research concepts. Every entry distinguishes personal products from client work and states current verification status honestly.
          </p>
        </header>

        {/* Interactive Filter Controls */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 pb-4 border-b border-[#1D3029]"
        >
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            const count = countProjectsInCategory(projects, category);
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#064E3B] border-[#34D399]/60 text-white'
                    : 'bg-[#101C18] border-[#1D3029] text-[#A7B5AF] hover:text-white hover:border-[#2A433A]'
                }`}
              >
                {category} <span className="text-[#7C8E86] ml-1 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-xl bg-[#101C18] border border-[#1D3029] text-center space-y-3">
            <p className="text-base font-medium text-white">No projects match this filter.</p>
            <Button variant="secondary" onClick={() => setSelectedCategory('All')}>
              Show All Projects
            </Button>
          </div>
        )}

        {/* Separate Client Website Development Section */}
        <section className="pt-8 border-t border-[#1D3029] space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
              Client Engagements
            </p>
            <h2 className="font-display text-2xl font-bold text-white">
              Client Website Development
            </h2>
            <p className="text-sm text-[#A7B5AF]">
              Listed separately from personally owned {siteConfig.companyName} products. Only published in detail after verifying live URLs and client permissions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clientWorkItems.map((item) => {
              const safeUrl = item.websiteUrl && isSafeExternalUrl(item.websiteUrl);
              return (
                <article
                  key={item.id}
                  className="p-6 rounded-xl bg-[#101C18] border border-[#1D3029] space-y-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#34D399]">
                      {item.projectType}
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.clientName}
                    </h3>
                  </div>
                  <p className="text-sm text-[#A7B5AF] leading-relaxed">
                    {item.description}
                  </p>
                  <p className="text-xs text-[#7C8E86] leading-relaxed">
                    {item.verificationNote} {item.permissionNote}
                  </p>
                  {safeUrl && item.websiteUrl && (
                    <a
                      href={item.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#34D399] transition-colors"
                    >
                      Visit Referenced Website
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
