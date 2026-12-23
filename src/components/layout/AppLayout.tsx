import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Navbar } from '../navigation/Navbar';
import { CvModal } from '../ui/CvModal';
import { Footer } from './Footer';

interface AppLayoutProps {
  children: ReactNode;
  onRegisterCvOpener?: (fn: () => void) => void;
}

export function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    const handleOpenCvEvent = () => setCvOpen(true);
    window.addEventListener('open-cv-modal', handleOpenCvEvent);
    return () => window.removeEventListener('open-cv-modal', handleOpenCvEvent);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#07110F] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#064E3B] focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      <Navbar onOpenCv={() => setCvOpen(true)} />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
