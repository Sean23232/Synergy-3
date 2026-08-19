import { useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { Loader } from './components/Loader';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { StrategicPositioning } from './components/StrategicPositioning';
import { CoreCapabilities } from './components/CoreCapabilities';
import { DataAdvantage } from './components/DataAdvantage';
import { ProofResults } from './components/ProofResults';
import { LogoWall } from './components/LogoWall';
import { CaseStudies } from './components/CaseStudies';
import { Testimonials } from './components/Testimonials';
import { ConsumerConnect } from './components/ConsumerConnect';
import { WhySynergy } from './components/WhySynergy';
import { VisualBreak } from './components/VisualBreak';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-brand origin-left z-[60]"
    />
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {loading && <Loader onComplete={() => setLoading(false)} />}

      <main className={loading ? 'opacity-0' : 'opacity-100 transition-opacity duration-700'}>
        <Nav />
        <Hero />
        <Marquee />
        <StrategicPositioning />
        <CoreCapabilities />
        <DataAdvantage />
        <ProofResults />
        <LogoWall />
        <CaseStudies />
        <Testimonials />
        <ConsumerConnect />
        <WhySynergy />
        <VisualBreak />
        <Contact />
        <Footer />
      </main>
    </MotionConfig>
  );
}
