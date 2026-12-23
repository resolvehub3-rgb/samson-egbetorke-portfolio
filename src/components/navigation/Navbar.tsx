import { motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../../data/siteConfig';

interface NavbarProps {
  onOpenCv: () => void;
}

export function Navbar({ onOpenCv }: NavbarProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const isHome = location.pathname === '/';
  const isRouteActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || !isHome || mobileOpen
          ? 'bg-[#07110F]/95 border-b border-[#1D3029]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-white hover:text-[#34D399] transition-colors whitespace-nowrap shrink-0"
        >
          {siteConfig.fullName}
        </Link>

        {/* Zone 2: Horizontal Navigation Links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isRouteActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-white' : 'text-[#A7B5AF] hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#34D399]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Download CV Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#064E3B] border border-[#34D399]/35 rounded-lg hover:bg-[#047857] hover:border-[#34D399]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg border border-[#1D3029] bg-[#101C18] text-white hover:border-[#34D399]/55 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#0B1613] border-b border-[#1D3029] px-5 sm:px-8 py-5"
        >
          <div className="flex flex-col divide-y divide-[#1D3029]">
            {siteConfig.navLinks.map((link) => {
              const active = isRouteActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3.5 text-sm font-medium transition-colors flex items-center justify-between ${
                    active ? 'text-[#34D399]' : 'text-[#A7B5AF] hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && <span className="text-xs font-medium">Current</span>}
                </Link>
              );
            })}
          </div>
          <div className="pt-4 mt-2 border-t border-[#1D3029]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCv();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#064E3B] border border-[#34D399]/35 rounded-lg hover:bg-[#047857] transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              View / Download CV
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
