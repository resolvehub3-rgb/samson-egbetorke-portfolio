import { Link } from 'react-router-dom';
import { getContactChannels, siteConfig } from '../../data/siteConfig';
import { isSafeExternalUrl } from '../../lib/contactValidation';

export function Footer() {
  const year = new Date().getFullYear();
  const configuredChannels = getContactChannels().filter(
    (ch) => ch.href && (ch.href.startsWith('mailto:') || ch.href.startsWith('tel:') || isSafeExternalUrl(ch.href)),
  );

  return (
    <footer className="bg-[#060E0C] border-t border-[#1D3029] mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-5 space-y-3">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-white hover:text-[#34D399] transition-colors inline-block"
            >
              {siteConfig.fullName}
            </Link>
            <p className="text-sm text-[#A7B5AF] leading-relaxed">
              {siteConfig.professionalTitle}
            </p>
            <p className="text-sm font-medium text-[#34D399]">
              {siteConfig.founderDesignation}
            </p>
            <p className="text-xs text-[#7C8E86] max-w-sm leading-relaxed pt-1">
              {siteConfig.primaryTagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#A7B5AF] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>
            <p className="text-sm text-[#A7B5AF]">
              Based in {siteConfig.location} · {siteConfig.availabilityStatement}
            </p>
            {configuredChannels.length > 0 ? (
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {configuredChannels.map((ch) => (
                  <li key={ch.id}>
                    <a
                      href={ch.href}
                      target={ch.href.startsWith('http') ? '_blank' : undefined}
                      rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-[#A7B5AF] hover:text-[#34D399] transition-colors"
                    >
                      {ch.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#7C8E86] leading-relaxed">
                Direct social and phone links are pending verification. Please use the{' '}
                <Link to="/contact" className="text-white underline underline-offset-4 hover:text-[#34D399]">
                  contact form
                </Link>{' '}
                to send an enquiry.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1D3029] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#7C8E86]">
          <p>
            © {year} {siteConfig.fullName}. All rights reserved.
          </p>
          <p>{siteConfig.companyName}</p>
        </div>
      </div>
    </footer>
  );
}
