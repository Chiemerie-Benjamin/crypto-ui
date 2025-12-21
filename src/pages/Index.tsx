import { Suspense, useState, useEffect, useRef } from 'react';
import Navbar from '@/components/sections/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import TokensSection from '@/components/sections/TokensSection';
import CTASection from '@/components/sections/CTASection';
import Footer from '@/components/sections/Footer';
import RobotGuide from '@/components/3d/RobotGuide';

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary animate-pulse mx-auto mb-4" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

const sections = ['home', 'features', 'tokens', 'cta'];

const Index = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const observerRefs = useRef<Map<string, IntersectionObserverEntry>>(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          observerRefs.current.set(entry.target.id, entry);
        });

        // Find the most visible section
        let maxRatio = 0;
        let visibleSection = 0;
        
        observerRefs.current.forEach((entry, id) => {
          if (entry.intersectionRatio > maxRatio) {
            maxRatio = entry.intersectionRatio;
            const index = sections.indexOf(id);
            if (index !== -1) {
              visibleSection = index;
            }
          }
        });

        if (maxRatio > 0.3) {
          setCurrentSection(visibleSection);
        }
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        rootMargin: '-10% 0px -10% 0px',
      }
    );

    // Observe all sections
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Suspense fallback={<LoadingFallback />}>
        <Navbar />
        <main>
          <div id="home">
            <HeroSection />
          </div>
          <div id="features">
            <FeaturesSection />
          </div>
          <div id="tokens">
            <TokensSection />
          </div>
          <div id="cta">
            <CTASection />
          </div>
        </main>
        <Footer />
        <RobotGuide currentSection={currentSection} sections={sections} />
      </Suspense>
    </div>
  );
};

export default Index;
