import { siteConfig } from '../../data/siteConfig';
import { User } from 'lucide-react';
import { useState } from 'react';

interface PortraitFrameProps {
  compact?: boolean;
  className?: string;
}

/**
 * Displays Samson's real professional portrait once supplied in siteConfig.portrait.photoUrl.
 * Until then, renders an intentional, clearly identified portrait placeholder frame
 * (no AI-generated face or unrelated stock person).
 */
export function PortraitFrame({ compact = false, className = '' }: PortraitFrameProps) {
  const [imageError, setImageError] = useState(false);
  const photoUrl = siteConfig.portrait.photoUrl;
  const showPhoto = Boolean(photoUrl) && !imageError;

  return (
    <div
      className={`relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#1D3029] bg-[#101C18] ${className}`}
      data-testid="portrait-frame"
    >
      {showPhoto ? (
        <img
          src={photoUrl}
          alt={siteConfig.portrait.alt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="relative h-full w-full flex flex-col justify-between p-5 sm:p-6 surface-grid-subtle">
          {/* Subtle corner registration marks */}
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 h-4 w-4 border-t border-l border-[#34D399]/50"
          />
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 h-4 w-4 border-t border-r border-[#34D399]/50"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#34D399]/50"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#34D399]/50"
          />

          <div className="text-[11px] font-medium tracking-wider uppercase text-[#7C8E86]">
            Portrait Slot · 4:5
          </div>

          <div className="flex flex-col items-center text-center gap-4 my-auto">
            <div
              className={`${compact ? 'h-16 w-16' : 'h-20 w-20'} rounded-full border border-[#2A433A] bg-[#07110F] flex items-center justify-center`}
            >
              <User className={`${compact ? 'h-7 w-7' : 'h-9 w-9'} text-[#34D399]/80`} strokeWidth={1.5} />
            </div>
            <div className="space-y-1.5 max-w-[220px]">
              <p className="font-display text-sm font-semibold text-white">
                {siteConfig.fullName}
              </p>
              <p className="text-xs text-[#A7B5AF] leading-relaxed">
                Reserved for Samson’s genuine professional photograph.
              </p>
            </div>
          </div>

          <div className="text-[11px] text-[#7C8E86] flex items-center justify-between border-t border-[#1D3029] pt-3">
            <span>No AI-generated face</span>
            <span>{siteConfig.location}</span>
          </div>
        </div>
      )}
    </div>
  );
}
