import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import heroVilla from '../assets/modern_villa_architecture_night.jpg';

const STATS = [
  { value: 2400, prefix: '', suffix: '+', label: 'Floor plans generated' },
  { value: 98, prefix: '', suffix: '%', label: 'Estimate accuracy' },
  { value: 350, prefix: '₹', suffix: 'Cr', label: 'Projects planned' },
];

function CountUp({ target, prefix, suffix, active }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const controls = animate(0, target, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [active, target]);

  return (
    <span>
      {prefix}
      {Math.round(value).toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-40px' });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-[#183863]">
      {/* Full-bleed cinematic backdrop */}
      <motion.img
        src={heroVilla}
        alt="Modern luxury villa at dusk, designed with AI architecture tools"
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduceMotion ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: 'easeOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#183863]/95 via-[#183863]/70 to-[#183863]/25" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#183863]/90 to-transparent" />

      {/* Asymmetric content — headline anchored top-left */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-24 pt-32 sm:px-10 sm:pt-36 lg:pt-44"
      >
        <motion.div variants={item} className="flex items-center gap-4">
          <div className="relative h-px w-16 overflow-hidden bg-white/20">
            <motion.span
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#F5A623] to-transparent"
              animate={reduceMotion ? undefined : { x: ['-100%', '220%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
            />
          </div>
          <p className="font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623] sm:text-sm">
            AI-Powered Construction Intelligence
          </p>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 max-w-3xl font-['Playfair_Display'] text-[2.9rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Build the home you've{' '}
          <span className="italic text-[#F5A623]">always imagined.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl font-['Source_Sans_3'] text-base leading-relaxed text-white/80 sm:text-lg"
        >
          One intelligent platform for AI floor planning, bespoke home design, and instant
          cost estimation — guiding you from first sketch to final walkthrough.
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
          <motion.button
            type="button"
            onClick={() => scrollTo('lead-capture')}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="group inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-8 py-3.5 font-['Source_Sans_3'] text-sm font-semibold text-[#183863] shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:brightness-105 sm:text-base"
          >
            Get a Free Consultation
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            type="button"
            onClick={() => scrollTo('features')}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/60 px-8 py-3.5 font-['Source_Sans_3'] text-sm font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white/10 sm:text-base"
          >
            Explore the Platform
          </motion.button>
        </motion.div>

        {/* Live metric tile — anchored bottom-right on desktop, stacked on mobile */}
        <motion.div
          ref={statsRef}
          variants={item}
          className="mt-14 w-full max-w-md lg:absolute lg:bottom-12 lg:right-12 lg:mt-0"
        >
          <div className="rounded-[24px] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:p-7">
            <div className="flex items-center justify-between">
              <p className="font-['Source_Sans_3'] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#183863]/60">
                Live platform metrics
              </p>
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full bg-[#F5A623] opacity-75 ${
                    reduceMotion ? '' : 'animate-ping'
                  }`}
                />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F5A623]" />
              </span>
            </div>
            <div className="mt-5 grid grid-cols-3 divide-x divide-[#183863]/10">
              {STATS.map((stat, i) => (
                <div key={stat.label} className={i === 0 ? 'pr-4' : 'px-4'}>
                  <p className="font-['Playfair_Display'] text-2xl font-bold text-[#183863] sm:text-3xl">
                    <CountUp
                      target={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      active={statsInView}
                    />
                  </p>
                  <p className="mt-1 font-['Source_Sans_3'] text-[11px] leading-snug text-[#183863]/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('features')}
        aria-label="Scroll to features"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/70 transition-colors duration-300 hover:text-white lg:flex"
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="font-['Source_Sans_3'] text-[10px] font-semibold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
}
