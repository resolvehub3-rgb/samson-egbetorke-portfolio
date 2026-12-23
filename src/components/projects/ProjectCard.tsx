import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../../types/portfolio';
import { isSafeExternalUrl } from '../../lib/contactValidation';
import { ProjectSchematic } from './ProjectSchematic';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const primaryVisual = project.visuals[0];
  const hasSafeLiveUrl =
    project.liveUrl && isSafeExternalUrl(project.liveUrl.url);

  return (
    <article className="group flex flex-col h-full bg-[#101C18] border border-[#1D3029] hover:border-[#34D399]/45 rounded-xl overflow-hidden transition-colors duration-200">
      <Link
        to={`/projects/${project.slug}`}
        className="flex flex-col h-[318px] w-full overflow-hidden border-b border-[#1D3029] focus-visible:outline-offset-[-2px]"
        aria-label={`View case study for ${project.name}`}
      >
        {primaryVisual && (
          <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.015]">
            <ProjectSchematic visual={primaryVisual} projectName={project.name} compact />
          </div>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-5 sm:p-6 gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A7B5AF]">
            <span>{project.categories[0]}</span>
            <span aria-hidden="true" className="text-[#2A433A]">·</span>
            <span className="text-[#34D399] font-medium">{project.status}</span>
          </div>

          <h3 className="font-display text-lg font-bold text-white leading-snug">
            <Link
              to={`/projects/${project.slug}`}
              className="hover:text-[#34D399] transition-colors"
            >
              {project.name}
            </Link>
          </h3>

          <p className="text-sm text-[#A7B5AF] leading-relaxed line-clamp-3">
            {project.shortDescription}
          </p>
        </div>

        <div className="mt-auto pt-4 border-t border-[#1D3029] flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#34D399] transition-colors whitespace-nowrap"
          >
            View Case Study
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          {hasSafeLiveUrl && project.liveUrl && (
            <a
              href={project.liveUrl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A7B5AF] hover:text-white transition-colors whitespace-nowrap"
            >
              {project.liveUrl.isTestDeployment ? 'Test Link' : 'Live Demo'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
