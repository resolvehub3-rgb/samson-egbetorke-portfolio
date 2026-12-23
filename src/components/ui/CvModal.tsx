import { Download, FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { educationItems } from '../../data/portfolioContent';
import { Button } from './Button';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Accessible CV viewer and download experience.
 * Supports dropping in the real approved PDF via siteConfig.cv.pdfUrl without
 * restructuring the app. Never invents fake employment dates or qualifications.
 */
export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const hasPdf = Boolean(siteConfig.cv.pdfUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07110F]/92"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] flex flex-col bg-[#101C18] border border-[#2A433A] rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#1D3029]">
          <div>
            <h2 id="cv-modal-title" className="font-display text-lg font-bold text-white">
              Curriculum Vitae — {siteConfig.fullName}
            </h2>
            <p className="text-xs text-[#A7B5AF] mt-1">
              {siteConfig.professionalTitle} · {siteConfig.founderDesignation}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV viewer"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#2A433A] text-[#A7B5AF] hover:text-white hover:border-[#34D399]/60 transition-colors cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 space-y-6">
          {hasPdf ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4 p-4 rounded-lg bg-[#07110F] border border-[#1D3029]">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-[#34D399]" />
                  <div>
                    <p className="text-sm font-medium text-white">{siteConfig.cv.fileName}</p>
                    <p className="text-xs text-[#A7B5AF]">Approved PDF Document</p>
                  </div>
                </div>
                <a
                  href={siteConfig.cv.pdfUrl}
                  download={siteConfig.cv.fileName}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#064E3B] hover:bg-[#047857] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
              </div>
              <iframe
                src={siteConfig.cv.pdfUrl}
                title={`Curriculum Vitae of ${siteConfig.fullName}`}
                className="w-full h-[460px] rounded-lg border border-[#1D3029] bg-[#07110F]"
              />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-[#07110F] border border-[#2A433A]">
                <p className="text-sm font-medium text-white mb-1.5">
                  Approved CV PDF Not Yet Supplied
                </p>
                <p className="text-xs text-[#A7B5AF] leading-relaxed">
                  To avoid publishing fictional dates, qualifications or contact information, this placeholder is shown until the real approved PDF is placed at{' '}
                  <code className="text-[#34D399]">/public/cv/samson-egbetorke-cv.pdf</code> and linked via{' '}
                  <code className="text-[#34D399]">siteConfig.cv.pdfUrl</code>.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-sm font-semibold text-white">
                  Verified Profile Summary
                </h3>
                <p className="text-sm text-[#A7B5AF] leading-relaxed">
                  {siteConfig.heroIntro} {siteConfig.founderDesignation}. Based in {siteConfig.location}.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-sm font-semibold text-white">
                  Education (Subject to Confirmation of Dates & Titles)
                </h3>
                <ul className="divide-y divide-[#1D3029] border-t border-b border-[#1D3029]">
                  {educationItems.map((edu) => (
                    <li key={edu.institution} className="py-3">
                      <p className="text-sm font-medium text-white">{edu.institution}</p>
                      <p className="text-xs text-[#A7B5AF] mt-0.5">{edu.program}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#1D3029] flex flex-wrap items-center justify-between gap-3 bg-[#0C1613]">
          <p className="text-xs text-[#7C8E86]">
            {hasPdf ? 'Ready for viewing and download.' : 'Request full CV via Contact page.'}
          </p>
          <div className="flex items-center gap-3">
            <Button variant="secondary" to="/contact" onClick={onClose}>
              Request via Contact
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
