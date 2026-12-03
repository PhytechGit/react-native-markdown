import { AgentsSection } from '@/components/home/AgentsSection';
import { ClosingSection } from '@/components/home/ClosingSection';
import { ComponentsSection } from '@/components/home/ComponentsSection';
import { Hero } from '@/components/home/Hero';
import { PerformanceSection } from '@/components/home/PerformanceSection';
import { SiteFooter } from '@/components/home/SiteFooter';
import { Specimen } from '@/components/home/Specimen';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Specimen />
      <ComponentsSection />
      <PerformanceSection />
      <AgentsSection />
      <ClosingSection />
      <SiteFooter />
    </main>
  );
}
