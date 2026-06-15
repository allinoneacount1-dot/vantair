export const dynamic = 'force-static';

import HeroSection from '@/components/sections/HeroSection';
import ProblemSection from '@/components/sections/ProblemSection';
import WhatIsSection from '@/components/sections/WhatIsSection';
import IntelligenceEngineSection from '@/components/sections/IntelligenceEngineSection';
import AIDemoSection from '@/components/sections/AIDemoSection';
import EcosystemSection from '@/components/sections/EcosystemSection';
import UseCasesSection from '@/components/sections/UseCasesSection';
import RoadmapSection from '@/components/sections/RoadmapSection';
import CommunitySection from '@/components/sections/CommunitySection';
import FinalCTASection from '@/components/sections/FinalCTASection';
import Footer from '@/components/ui/Footer';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <WhatIsSection />
      <IntelligenceEngineSection />
      <AIDemoSection />
      <EcosystemSection />
      <UseCasesSection />
      <RoadmapSection />
      <CommunitySection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
