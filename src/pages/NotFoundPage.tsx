import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function NotFoundPage() {
  useDocumentMeta({
    title: `Page Not Found — ${siteConfig.fullName}`,
    description: 'The page you are looking for could not be found.',
  });

  return (
    <div className="pt-[140px] pb-28 px-5 sm:px-8">
      <div className="max-w-lg mx-auto text-center space-y-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#34D399] tabular-nums">
          404 · Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          This page does not exist.
        </h1>
        <p className="text-sm sm:text-base text-[#A7B5AF] leading-relaxed">
          The link may be outdated or mistyped. You can return to the homepage or browse the portfolio projects.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Button>
          <Button to="/projects" variant="secondary">
            Explore Projects
          </Button>
        </div>
      </div>
    </div>
  );
}
