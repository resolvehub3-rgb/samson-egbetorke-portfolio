import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectCaseStudyPage = lazy(() => import('./pages/projects/ProjectCaseStudyPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center pt-[72px]">
      <div className="h-8 w-8 rounded-full border-2 border-[#1D3029] border-t-[#34D399] animate-spin" aria-label="Loading page" />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppLayout>
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route
                path="/projects/business-finance-os"
                element={<ProjectCaseStudyPage slug="business-finance-os" />}
              />
              <Route
                path="/projects/samley-guard-os"
                element={<ProjectCaseStudyPage slug="samley-guard-os" />}
              />
              <Route
                path="/projects/samtill-pos"
                element={<ProjectCaseStudyPage slug="samtill-pos" />}
              />
              <Route
                path="/projects/samleybook"
                element={<ProjectCaseStudyPage slug="samleybook" />}
              />
              <Route
                path="/projects/qusar-pos"
                element={<ProjectCaseStudyPage slug="qusar-pos" />}
              />
              <Route
                path="/projects/korle-bu-wayfinding"
                element={<ProjectCaseStudyPage slug="korle-bu-wayfinding" />}
              />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AppLayout>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
