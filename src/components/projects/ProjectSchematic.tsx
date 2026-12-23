import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectVisual } from '../../types/portfolio';

interface ProjectSchematicProps {
  visual: ProjectVisual;
  projectName: string;
  compact?: boolean;
  onExpand?: () => void;
}

/**
 * Renders an honest, architectural system blueprint instead of fabricated UI screenshots.
 * Clickable to open in the accessible lightbox viewer when onExpand is provided.
 */
export function ProjectSchematic({
  visual,
  projectName,
  compact = false,
  onExpand,
}: ProjectSchematicProps) {
  const content = (
    <div
      className={`relative w-full h-full flex flex-col justify-between bg-[#0B1613] surface-grid-subtle text-left ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#34D399]">
            {visual.kind === 'architecture' ? 'System Blueprint' : 'Workflow Schematic'}
          </p>
          <p className={`font-display font-semibold text-white truncate ${compact ? 'text-xs mt-0.5' : 'text-sm mt-1'}`}>
            {visual.title}
          </p>
        </div>
        <span className="text-[10px] font-medium text-[#7C8E86] whitespace-nowrap shrink-0">
          Diagram
        </span>
      </div>

      <div className={`flex flex-col ${compact ? 'gap-1.5' : 'gap-2.5'} my-auto`}>
        {visual.layers.map((layer, index) => (
          <div
            key={layer.label}
            className={`flex flex-col ${
              compact ? 'gap-0.5 px-2.5 py-1.5' : 'sm:flex-row sm:items-center sm:justify-between gap-1 px-3 py-2'
            } rounded-md border border-[#1D3029] bg-[#101C18]/90`}
          >
            <span className={`${compact ? 'text-[11px]' : 'text-xs'} font-semibold text-white whitespace-nowrap`}>
              {visual.kind === 'architecture' ? `${index + 1}. ` : ''}
              {layer.label}
            </span>
            <span className={`${compact ? 'text-[10px] truncate' : 'text-[11px] sm:text-right'} text-[#A7B5AF] leading-snug`}>
              {layer.detail}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-[#7C8E86] mt-3 pt-2 border-t border-[#1D3029] truncate">
        {projectName} · Conceptual diagram (not a live screenshot)
      </p>
    </div>
  );

  if (onExpand) {
    return (
      <button
        type="button"
        onClick={onExpand}
        aria-label={`Open ${visual.title} for ${projectName} in larger viewer`}
        className="w-full h-full block rounded-lg overflow-hidden border border-[#1D3029] hover:border-[#34D399]/60 transition-colors cursor-pointer group"
      >
        {content}
      </button>
    );
  }

  return (
    <div className="w-full h-full rounded-lg overflow-hidden border border-[#1D3029]">
      {content}
    </div>
  );
}

interface VisualLightboxProps {
  visual: ProjectVisual | null;
  projectName: string;
  onClose: () => void;
}

export function VisualLightbox({ visual, projectName, onClose }: VisualLightboxProps) {
  useEffect(() => {
    if (!visual) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [visual, onClose]);

  if (!visual) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${visual.title} viewer`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07110F]/92"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#101C18] border border-[#2A433A] rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#1D3029]">
          <div>
            <h3 className="font-display text-base font-semibold text-white">{visual.title}</h3>
            <p className="text-xs text-[#A7B5AF] mt-0.5">{projectName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close diagram viewer"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#2A433A] text-[#A7B5AF] hover:text-white hover:border-[#34D399]/60 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="min-h-[300px]">
            <ProjectSchematic visual={visual} projectName={projectName} />
          </div>
          <p className="text-xs text-[#A7B5AF] mt-4 leading-relaxed">{visual.caption}</p>
        </div>
      </div>
    </div>
  );
}
