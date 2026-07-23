import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const NAVY = '#183863';
const GOLD = '#F5A623';
const GRAPHITE = '#393C41';
const PEWTER = '#5C5E62';
const ASH = '#F4F4F4';
const BORDER = '#EEEEEE';

const TESTIMONIALS = [
  {
    quote:
      'The AI Floor Planner turned months of back-and-forth with architects into a single afternoon. We walked into our builder with a plan we actually loved — and it priced out within 2% of the estimate.',
    name: 'Sarah Mitchell',
    role: 'Homeowner',
    location: 'Austin, TX',
    project: 'Custom Hill Country Residence',
    initials: 'SM',
  },
  {
    quote:
      'We run feasibility on every parcel before we bid. The cost estimator has become the first tool my team opens each morning — it has paid for itself on a single project, many times over.',
    name: 'David Chen',
    role: 'Principal',
    location: 'Chen Development Group',
    project: '12-Home Subdivision, Denver',
    initials: 'DC',
  },
  {
    quote:
      'I described the home I grew up dreaming about, and the AI Home Designer showed it to me — light pouring through the stairwell, the kitchen open to the garden. My husband cried. Then we built it.',
    name: 'Priya Raman',
    role: 'Homeowner',
    location: 'Seattle, WA',
    project: 'Modern Lakeside Villa',
    initials: 'PR',
  },
  {
    quote:
      'Clients used to chase us for updates. Now the voice assistant answers them at 9pm on a Sunday, and the dashboards keep every draw, crew, and milestone in one place. Our referral rate doubled.',
    name: 'Marcus Webb',
    role: 'Founder',
    location: 'Webb & Sons Builders',
    project: '40+ Projects Managed',
    initials: 'MW',
  },
];

const AUTOPLAY_MS = 6500;

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const count = TESTIMONIALS.length;
  const timerRef = useRef(null);

  const goTo = useCallback(
    (next) => {
      setDirection(next > index || (index === count - 1 && next === 0) ? 1 : -1);
      setIndex(((next % count) + count) % count);
    },
    [index, count]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused) return undefined;
    timerRef.current = setInterval(goNext, AUTOPLAY_MS);
    return () => clearInterval(timerRef.current);
  }, [paused, index, goNext]);

  const current = TESTIMONIALS[index] ?? TESTIMONIALS[0];

  const slideVariants = {
    enter: (dir) => ({ opacity: 0, x: dir * 48 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir * -48 }),
  };

  return (
    <section id="testimonials" className="w-full py-24 sm:py-32" style={{ backgroundColor: ASH }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — heading + rating summary */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span
              className="font-['Source_Sans_3'] text-xs font-semibold uppercase"
              style={{ color: GOLD, letterSpacing: '0.14em' }}
            >
              Client Stories
            </span>
            <h2
              className="font-['Playfair_Display'] mt-4 text-4xl font-extrabold leading-tight sm:text-5xl"
              style={{ color: NAVY }}
            >
              Trusted by the people who build — and live in — remarkable homes
            </h2>
            <p
              className="font-['Source_Sans_3'] mt-5 max-w-md text-base leading-relaxed"
              style={{ color: PEWTER }}
            >
              From first sketch to final walkthrough, homeowners and builders rely on our AI
              platform to design, estimate, and deliver with confidence.
            </p>

            <div className="mt-10 flex items-end gap-4">
              <span
                className="font-['Playfair_Display'] text-6xl font-extrabold leading-none"
                style={{ color: NAVY }}
              >
                4.9
              </span>
              <div className="pb-1">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill={GOLD} style={{ color: GOLD }} strokeWidth={0} />
                  ))}
                </div>
                <p
                  className="font-['Source_Sans_3'] mt-2 text-sm font-semibold"
                  style={{ color: GRAPHITE }}
                >
                  Average rating across 300+ completed projects
                </p>
              </div>
            </div>

            {/* Desktop arrows */}
            <div className="mt-10 hidden gap-3 lg:flex">
              <CarouselButton onClick={goPrev} label="Previous testimonial">
                <ChevronLeft size={20} />
              </CarouselButton>
              <CarouselButton onClick={goNext} label="Next testimonial">
                <ChevronRight size={20} />
              </CarouselButton>
            </div>
          </motion.div>

          {/* Right — carousel */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          >
            <div
              className="relative overflow-hidden rounded-[24px] bg-white"
              style={{
                border: `1px solid ${BORDER}`,
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="relative min-h-[380px] sm:min-h-[340px]">
                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.figure
                    key={index}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12"
                  >
                    <div>
                      <Quote
                        size={44}
                        fill={GOLD}
                        style={{ color: GOLD, opacity: 0.9 }}
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                      <blockquote
                        className="font-['Playfair_Display'] mt-6 text-xl font-bold leading-relaxed sm:text-2xl"
                        style={{ color: NAVY }}
                      >
                        “{current.quote}”
                      </blockquote>
                    </div>

                    <figcaption className="mt-8 flex items-center gap-4 border-t pt-6" style={{ borderColor: BORDER }}>
                      <span
                        className="font-['Playfair_Display'] flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold"
                        style={{ backgroundColor: NAVY, color: GOLD, letterSpacing: '0.04em' }}
                        aria-hidden="true"
                      >
                        {current.initials}
                      </span>
                      <div>
                        <p className="font-['Source_Sans_3'] text-base font-semibold" style={{ color: NAVY }}>
                          {current.name}
                        </p>
                        <p className="font-['Source_Sans_3'] text-sm" style={{ color: PEWTER }}>
                          {current.role} · {current.location}
                        </p>
                      </div>
                      <span
                        className="font-['Source_Sans_3'] ml-auto hidden rounded-full px-4 py-1.5 text-xs font-semibold uppercase sm:inline-block"
                        style={{ backgroundColor: ASH, color: GRAPHITE, letterSpacing: '0.08em' }}
                      >
                        {current.project}
                      </span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              {/* Gold progress hairline */}
              <div className="h-1 w-full" style={{ backgroundColor: BORDER }}>
                <motion.div
                  key={`bar-${index}-${paused ? 'p' : 'r'}`}
                  className="h-full"
                  style={{ backgroundColor: GOLD, transformOrigin: 'left' }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={paused ? { duration: 0.2 } : { duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                />
              </div>
            </div>

            {/* Dots + mobile arrows */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2.5">
                {(TESTIMONIALS ?? []).map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: i === index ? 28 : 8,
                      backgroundColor: i === index ? GOLD : '#D0D1D2',
                    }}
                  />
                ))}
              </div>
              <div className="flex gap-3 lg:hidden">
                <CarouselButton onClick={goPrev} label="Previous testimonial">
                  <ChevronLeft size={20} />
                </CarouselButton>
                <CarouselButton onClick={goNext} label="Next testimonial">
                  <ChevronRight size={20} />
                </CarouselButton>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CarouselButton({ onClick, label, children }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="flex h-12 w-12 items-center justify-center rounded-full bg-transparent transition-colors duration-200"
      style={{ border: `1px solid #D0D1D2`, color: NAVY }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = NAVY;
        e.currentTarget.style.color = '#fff';
        e.currentTarget.style.borderColor = NAVY;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
        e.currentTarget.style.color = NAVY;
        e.currentTarget.style.borderColor = '#D0D1D2';
      }}
    >
      {children}
    </motion.button>
  );
}
