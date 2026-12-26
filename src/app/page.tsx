import { About } from '@/components/sections/About';
import { BentoHighlights } from '@/components/sections/BentoHighlights';
import { Hero } from '@/components/sections/Hero';
import { Footer } from '@/components/layout/Footer';
import { SiteShell } from '@/components/layout/SiteShell';
import { profile } from '@/data/portfolio';
import { assetExists } from '@/lib/asset-check';
import { PortfolioSections } from '@/components/sections/PortfolioSections';

export default function HomePage() {
  return (
    <>
      <SiteShell />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <main id="main-content">
        <Hero hasProfileImage={assetExists(profile.profileImage)} />
        <BentoHighlights />
        <About />
        <PortfolioSections />
      </main>
      <Footer />
    </>
  );
}
