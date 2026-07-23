import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

// Single source of truth: spec.nav_links (verbatim labels + hash routes, one-page site)
const NAV_LINKS = [
  { label: 'Home', route: '#home' },
  { label: 'Features', route: '#features' },
  { label: 'Portfolio', route: '#portfolio' },
  { label: 'Testimonials', route: '#testimonials' },
  { label: 'Contact', route: '#lead-capture' },
];

// App-wide primary CTA — "Get a free consultation" → lead capture section
const PRIMARY_CTA = { label: 'Get a Free Consultation', route: '#lead-capture' };

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const [menuOpen, setMenuOpen] = useState(false);

  // Frosted-glass solidify on scroll + lightweight scrollspy for the active link
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      let current = '#home';
      for (const { route } of NAV_LINKS) {
        const el = document.getElementById(route.slice(1));
        if (el && el.getBoundingClientRect().top + window.scrollY - 180 <= y) {
          current = route;
        }
      }
      setActiveHash(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pure frontend behavior: smooth in-page anchor navigation (no backend)
  const goTo = useCallback((e, hash) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveHash(hash);
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const linkColor = (isActive) =>
    scrolled
      ? isActive
        ? 'text-[#183863]'
        : 'text-[#5C5E62] hover:text-[#183863]'
      : isActive
        ? 'text-white'
        : 'text-white/75 hover:text-white';

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#EEEEEE] bg-white/85 shadow-[0_1px_3px_rgba(0,0,0,0.1)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => goTo(e, '#home')}
          className="group flex items-center gap-3"
          aria-label="Gaykhe Builder's and Contractor's — home"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#F5A623] bg-[#183863] font-['Playfair Display'] text-sm font-extrabold text-[#F5A623]">
            GB
          </span>
          <span className="flex flex-col leading-none">
            <span
              className={`font-['Playfair Display'] text-[17px] font-extrabold leading-tight tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-[#183863]' : 'text-white'
              }`}
            >
              GAYKHE BUILDER'S
            </span>
            <span
              className={`font-['Source Sans 3'] text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                scrolled ? 'text-[#5C5E62]' : 'text-white/70'
              }`}
            >
              and Contractor's
            </span>
          </span>
        </a>

        {/* Desktop nav — one link per spec.nav_links, in order */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => goTo(e, link.route)}
                className={`relative font-['Source Sans 3'] text-[14px] font-semibold tracking-[0.02em] transition-colors duration-200 ${linkColor(isActive)}`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-2 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#F5A623] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Desktop primary CTA — gold accent, navy text, soft shadow (no glow) */}
        <motion.a
          href={PRIMARY_CTA.route}
          onClick={(e) => goTo(e, PRIMARY_CTA.route)}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="hidden items-center gap-2 rounded-full bg-[#F5A623] px-6 py-3 font-['Source Sans 3'] text-[14px] font-semibold tracking-wide text-[#183863] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] lg:inline-flex"
        >
          {PRIMARY_CTA.label}
          <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
        </motion.a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          className={`inline-flex items-center justify-center rounded-full p-2 transition-colors duration-200 lg:hidden ${
            scrolled ? 'text-[#183863] hover:bg-[#F4F4F4]' : 'text-white hover:bg-white/10'
          }`}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer — same nav_links + primary CTA */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute inset-x-4 top-[80px] rounded-[24px] border border-[#EEEEEE] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.2)] lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {NAV_LINKS.map((link) => {
                const isActive = activeHash === link.route;
                return (
                  <a
                    key={link.route}
                    href={link.route}
                    onClick={(e) => goTo(e, link.route)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 font-['Source Sans 3'] text-[15px] font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#F4F4F4] text-[#183863]'
                        : 'text-[#5C5E62] hover:bg-[#F4F4F4] hover:text-[#183863]'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`h-1.5 w-1.5 rounded-full bg-[#F5A623] transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                );
              })}
              <motion.a
                href={PRIMARY_CTA.route}
                onClick={(e) => goTo(e, PRIMARY_CTA.route)}
                whileTap={{ scale: 0.97 }}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#F5A623] px-6 py-3.5 font-['Source Sans 3'] text-[15px] font-semibold text-[#183863] shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
              >
                {PRIMARY_CTA.label}
                <ArrowRight className="h-4 w-4" strokeWidth={2.25} />
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
