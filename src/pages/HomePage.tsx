import { ArrowRight, Download, MapPin } from 'lucide-react';
import { lazy, Suspense, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '../components/projects/ProjectCard';
import { Button } from '../components/ui/Button';
import { PortraitFrame } from '../components/ui/PortraitFrame';
import { Reveal, SectionHeader } from '../components/ui/SectionHeader';
import {
  journeyTimeline,
  services,
  skillGroups,
} from '../data/portfolioContent';
import { projects } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { getFeaturedProjects } from '../utils/projectFilter';

const HeroTechCanvas = lazy(() =>
  import('../components/ui/HeroTechCanvas').then((m) => ({
    default: m.HeroTechCanvas,
  })),
);

function Hero3DPlaceholder() {
  return (
    <div
      className="w-full h-full min-h-[280px] rounded-xl border border-[#1D3029] bg-[#0B1714] flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="h-24 w-24 rounded-full border border-[#064E3B] border-t-[#34D399]" />
    </div>
  );
}

export default function HomePage() {
  const featuredProjects = useMemo(() => getFeaturedProjects(projects).slice(0, 4), []);

  const structuredData = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: siteConfig.fullName,
        jobTitle: siteConfig.professionalTitle,
        description: siteConfig.heroIntro,
        address: {
          '@type': 'PostalAddress',
          addressCountry: siteConfig.location,
        },
        founder: {
          '@type': 'Organization',
          name: siteConfig.companyName,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: `${siteConfig.fullName} Portfolio`,
        description: siteConfig.primaryTagline,
      },
    ],
    [],
  );

  useDocumentMeta({
    title: `${siteConfig.fullName} — Software Developer & SaaS Builder`,
    description:
      'Portfolio of Samson Egbetorke — Software Developer, SaaS Builder, Technology Innovator, and Founder of SamTeck Technology Limited.',
    canonicalPath: '/',
    structuredData,
  });

  const openCv = () => {
    window.dispatchEvent(new CustomEvent('open-cv-modal'));
  };

  return (
    <div className="w-full">
      {/* Section A: Hero Experience */}
      <section className="relative pt-[72px] min-h-[calc(100vh-12px)] flex items-center hero-grid-bg border-b border-[#1D3029] overflow-hidden">
        {/* Subtle radial forest-green ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[-120px] right-[-100px] w-[520px] h-[520px] rounded-full bg-[#064E3B]/20 blur-[120px]"
        />

        <div className="relative max-w-7xl mx-auto w-full px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Identity & Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#A7B5AF]">
                <span className="inline-flex items-center gap-1.5 text-white">
                  <MapPin className="h-3.5 w-3.5 text-[#34D399]" />
                  {siteConfig.location}
                </span>
                <span aria-hidden="true" className="text-[#2A433A]">·</span>
                <span className="text-[#34D399]">{siteConfig.availabilityStatement}</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.06]">
                  {siteConfig.fullName.toUpperCase()}
                </h1>
                <p className="font-display text-base sm:text-lg font-semibold text-[#34D399]">
                  {siteConfig.professionalTitle}
                </p>
                <p className="text-sm sm:text-[15px] font-medium text-white/90">
                  {siteConfig.founderDesignation}
                </p>
              </div>

              <p className="text-[15px] sm:text-base text-[#A7B5AF] leading-relaxed max-w-xl">
                {siteConfig.heroIntro}
              </p>

              <p className="text-xs sm:text-sm font-medium text-[#7C8E86] max-w-xl">
                {siteConfig.primaryTagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button to="/projects" variant="primary">
                  Explore My Projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/contact" variant="secondary">
                  Get In Touch
                </Button>
                <Button variant="ghost" onClick={openCv}>
                  <Download className="h-4 w-4" />
                  View / Download CV
                </Button>
              </div>
            </div>

            {/* Visual Column: Genuine Portrait Placeholder + Interactive 3D Visual */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
              <PortraitFrame compact className="min-h-[340px]" />
              <div className="relative aspect-[4/5] sm:aspect-auto min-h-[320px] sm:min-h-[360px] rounded-xl border border-[#1D3029] bg-[#091411] overflow-hidden">
                <Suspense fallback={<Hero3DPlaceholder />}>
                  <HeroTechCanvas />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: Professional Introduction */}
      <section className="py-20 sm:py-24 border-b border-[#1D3029]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#34D399] mb-3">
                  Introduction
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Practical engineering shaped by problem-solving and design clarity.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5">
                <p className="text-[15px] sm:text-base text-[#A7B5AF] leading-relaxed">
                  My work spans custom software development, SaaS product engineering, business management platforms, point-of-sale workflows and AI-assisted systems. Grounded in visual design foundations and structured computer science study, I focus on turning real operational friction into dependable digital products.
                </p>
                <blockquote className="text-base sm:text-lg text-white font-medium leading-relaxed border-t border-b border-[#1D3029] py-5">
                  “{siteConfig.philosophyStatement}”
                </blockquote>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#34D399] hover:text-white transition-colors"
                >
                  Read my full background
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section C: Featured Projects */}
      <section className="py-20 sm:py-24 border-b border-[#1D3029]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            kicker="Selected Work"
            title="Featured Projects & Product Concepts"
            description="Systems built and explored across business operations, security workflows, retail technology and public wayfinding. Conceptual diagrams are used until approved live screenshots are supplied."
            action={
              <Button to="/projects" variant="secondary">
                All Projects
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section D: Technology Expertise */}
      <section className="py-20 sm:py-24 border-b border-[#1D3029] bg-[#0A1512]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            kicker="Capabilities"
            title="Technology Expertise"
            description="Focused on modern web engineering, relational data architecture, deployment workflows and practical AI integration—without inflated scores or invented percentages."
            action={
              <Button to="/skills" variant="secondary">
                Explore Skills
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-[#1D3029] pt-8">
            {skillGroups.map((group) => (
              <div key={group.id} className="space-y-3">
                <h3 className="font-display text-base font-bold text-white">
                  {group.title}
                </h3>
                <p className="text-xs text-[#7C8E86] leading-relaxed">
                  {group.summary}
                </p>
                <p className="text-sm text-[#A7B5AF] leading-relaxed pt-1">
                  {group.items.map((item) => item.name).join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section E: Professional Journey */}
      <section className="py-20 sm:py-24 border-b border-[#1D3029]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            kicker="Trajectory"
            title="Professional Journey"
            description="From early curiosity in electronics and graphic design to teaching, software engineering and building SamTeck Technology Limited."
            action={
              <Button to="/experience" variant="secondary">
                View Experience
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {journeyTimeline.map((step, idx) => (
              <Reveal key={step.phase} delay={idx * 0.05}>
                <div className="h-full flex flex-col justify-between p-6 rounded-xl bg-[#101C18] border border-[#1D3029]">
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#34D399] tabular-nums">
                      0{idx + 1}. {step.phase}
                    </p>
                    <h3 className="font-display text-base font-bold text-white leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#A7B5AF] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section F: Services Preview */}
      <section className="py-20 sm:py-24 border-b border-[#1D3029]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeader
            kicker="Services"
            title="How I Can Help"
            description="Practical software engineering, product development and digital design services tailored to real operational goals."
            action={
              <Button to="/services" variant="secondary">
                View All Services
                <ArrowRight className="h-4 w-4" />
              </Button>
            }
          />

          <div className="divide-y divide-[#1D3029] border-t border-b border-[#1D3029]">
            {services.slice(0, 4).map((service) => (
              <div
                key={service.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-5 flex items-baseline gap-4">
                  <span className="text-xs font-semibold text-[#34D399] tabular-nums">
                    {service.index}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    {service.title}
                  </h3>
                </div>
                <p className="md:col-span-7 text-sm text-[#A7B5AF] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section G: Founder Feature */}
      <section className="py-20 sm:py-24 border-b border-[#1D3029] bg-[#0B1613]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="rounded-xl border border-[#2A433A] bg-[#101C18] p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#34D399]">
                  Entrepreneurship &amp; Leadership
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  Founder of {siteConfig.companyName}
                </h2>
                <p className="text-[15px] text-[#A7B5AF] leading-relaxed max-w-2xl">
                  Through {siteConfig.companyName}, my goal is to build useful, scalable software products that solve practical business and operational challenges—starting in Ghana with a long-term ambition to compete internationally through strong engineering fundamentals and genuine customer value.
                </p>
                <p className="text-xs text-[#7C8E86]">
                  This remains the personal portfolio of {siteConfig.fullName}, centered on individual engineering, product direction and professional collaboration.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Button to="/about" variant="primary">
                  More About My Vision
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section H: Collaboration Invitation */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Have an Idea Worth Building?
          </h2>
          <p className="text-base text-[#A7B5AF] max-w-xl mx-auto leading-relaxed">
            Let’s turn your ideas, business challenges and technology opportunities into practical digital solutions.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact" variant="primary">
              Contact Me
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/projects" variant="secondary">
              Review My Work
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
