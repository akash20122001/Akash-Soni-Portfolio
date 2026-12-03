import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SystemsShowcase } from './components/SystemsShowcase';
import { SkillsSection } from './components/SkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { SPRING_RAIL } from './lib/motion';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, SPRING_RAIL);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F9F7] text-[#101411] flex flex-col">
        {/* Subtle 2px top reading-progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#14532D] z-50 pointer-events-none"
        />

        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <ExperienceTimeline />
          <SystemsShowcase />
          <SkillsSection />
        </main>

        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
