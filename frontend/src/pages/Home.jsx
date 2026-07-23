import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AIFeaturesShowcase from '../components/AIFeaturesShowcase';
import AIFloorPlannerDemo from '../components/AIFloorPlannerDemo';
import AICostEstimatorDemo from '../components/AICostEstimatorDemo';
import AIHomeDesignerShowcase from '../components/AIHomeDesignerShowcase';
import AIVoiceAssistantDemo from '../components/AIVoiceAssistantDemo';
import DashboardsTeaser from '../components/DashboardsTeaser';
import PortfolioGalleryShowcase from '../components/PortfolioGalleryShowcase';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import LeadCaptureForm from '../components/LeadCaptureForm';
import Footer from '../components/Footer';

import villaNight from '../assets/modern_villa_architecture_night.jpg';

const STATS = [
  { value: '240+', label: 'Signature residences designed & delivered' },
  { value: '₹7,000 Cr', label: 'Construction value orchestrated by AI' },
  { value: '32', label: 'Cities across three continents' },
  { value: '4.9', label: 'Average rating from private clients' },
];

// Gentle scroll-reveal preset shared by the page-level bands.
const fadeUp = (reduce, delay = 0) => ({
  initial: reduce ? false : { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: 'easeOut', delay },
});

function ProofBand() {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden bg-[#183863] py-20 md:py-28">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F5A623]/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-8">
        <motion.p
          {...fadeUp(reduce)}
          className="mb-14 text-center text-xs font-semibold uppercase tracking-[0.35em] text-[#F5A623]"
        >
          A Legacy in Numbers
        </motion.p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              {...fadeUp(reduce, 0.08 * (i + 1))}
              className="relative px-4 text-center"
            >
              {i > 0 && (
                <span className="absolute left-0 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-white/10 lg:block" />
              )}
              <div className="font-['Playfair_Display'] text-5xl font-bold leading-none tracking-tight text-[#F5A623] md:text-6xl">
                {s.value}
              </div>
              <div className="mx-auto mt-4 max-w-[220px] text-sm leading-relaxed text-white/60 md:text-base">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div {...fadeUp(reduce, 0.45)} className="mt-16 text-center">
          <a
            href="#lead-capture"
            className="group inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:text-[#F5A623]"
          >
            Begin your consultation
            <span className="h-px w-10 bg-[#F5A623] transition-all duration-300 group-hover:w-16" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function QuoteBand() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section ref={ref} className="relative h-[72vh] min-h-[480px] overflow-hidden">
      <motion.img
        src={villaNight}
        alt="Modern villa architecture illuminated at night"
        loading="lazy"
        style={reduce ? undefined : { y }}
        className="absolute left-0 top-[-12%] h-[124%] w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#183863]/90 via-[#183863]/45 to-[#183863]/25" />
      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-8 pb-16 md:pb-24">
        <motion.div {...fadeUp(reduce)} className="mb-8 h-px w-16 bg-[#F5A623]" />
        <motion.blockquote
          {...fadeUp(reduce, 0.1)}
          className="max-w-4xl font-['Playfair_Display'] text-3xl font-bold leading-tight tracking-[-0.02em] text-white md:text-5xl"
        >
          “We don’t simply build homes — we compose the spaces where a life unfolds.”
        </motion.blockquote>
        <motion.p
          {...fadeUp(reduce, 0.2)}
          className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-white/70 md:text-base"
        >
          Our Design Philosophy
        </motion.p>
      </div>
    </section>
  );
}

export default function Home() {
  const reduce = useReducedMotion();

  // Smooth anchor scrolling for the sticky-header hash navigation.
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = reduce ? '' : 'smooth';
    return () => {
      root.style.scrollBehavior = prev;
    };
  }, [reduce]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-['Source_Sans_3'] text-[#183863] antialiased selection:bg-[#F5A623]/30">
      <Header />
      <main>
        <HeroSection />

        <AIFeaturesShowcase />

        <AIFloorPlannerDemo />
        <AICostEstimatorDemo />
        <AIHomeDesignerShowcase />
        <AIVoiceAssistantDemo />
        <DashboardsTeaser />

        <ProofBand />

        <PortfolioGalleryShowcase />

        <QuoteBand />

        <TestimonialsCarousel />

        <LeadCaptureForm />
      </main>
      <Footer />
    </div>
  );
}
