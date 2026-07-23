import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Contact', route: '#lead-capture' },
  { label: 'Portfolio', route: '#portfolio' },
  { label: 'Features', route: '#features' },
];

function scrollToSection(hash) {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative w-full bg-[#183863] text-white"
    >
      {/* Gold hairline accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#F5A623]/70 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        {/* Big-CTA band */}
        <div className="flex flex-col gap-10 border-b border-white/10 pb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="mb-4 inline-block font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#F5A623]">
              Begin Your Project
            </span>
            <h2 className="font-['Playfair_Display'] text-4xl font-bold leading-[1.15] text-white md:text-5xl">
              Let&rsquo;s build something
              <span className="text-[#F5A623]"> extraordinary</span>.
            </h2>
            <p className="mt-4 max-w-md font-['Source_Sans_3'] text-base leading-relaxed text-white/60">
              Tell us about your vision — our AI-powered design team will craft a free, no-obligation consultation around it.
            </p>
          </div>

          <motion.a
            href="#lead-capture"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#lead-capture');
            }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F5A623] px-8 py-3.5 font-['Source_Sans_3'] text-sm font-semibold tracking-wide text-[#183863] shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-300 hover:brightness-105"
          >
            Get a Free Consultation
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        {/* Brand + navigation row */}
        <div className="flex flex-col gap-10 pt-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#F5A623] bg-white/5 font-['Playfair_Display'] text-xs font-extrabold text-[#F5A623]">
                GB
              </span>
              <span className="font-['Playfair_Display'] text-lg font-extrabold leading-tight tracking-tight text-white">
                Gaykhe Builder's
                <br />
                <span className="text-sm font-semibold tracking-[0.08em] text-white/60">and Contractor's</span>
              </span>
            </a>
            <p className="mt-4 font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.16em] text-[#F5A623]/80">
              By Chintamani Group
            </p>
            <p className="mt-3 font-['Source_Sans_3'] text-sm leading-relaxed text-white/50">
              We build your dream home with quality & trust — from planning to possession, we build more than just structures, we build relationships.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-1 md:items-end">
            <span className="mb-2 font-['Source_Sans_3'] text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
              Explore
            </span>
            <div className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.route}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.route);
                  }}
                  className="group relative font-['Source_Sans_3'] text-sm font-medium text-white/60 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#F5A623] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-2.5 md:items-end">
              <a href="tel:9657304626" className="flex items-center gap-2 font-['Source_Sans_3'] text-sm text-white/60 transition-colors duration-200 hover:text-white">
                <Phone className="h-3.5 w-3.5 text-[#F5A623]" />
                9657304626 / 7028503630
              </a>
              <a href="mailto:roshangaykhe7@gmail.com" className="flex items-center gap-2 font-['Source_Sans_3'] text-sm text-white/60 transition-colors duration-200 hover:text-white">
                <Mail className="h-3.5 w-3.5 text-[#F5A623]" />
                roshangaykhe7@gmail.com
              </a>
              <span className="flex items-start gap-2 font-['Source_Sans_3'] text-sm text-white/60 md:text-right">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5A623]" />
                At city Khamshet, Taluka - Maval, Dist - Pune, Maharashtra
              </span>
            </div>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="font-['Source_Sans_3'] text-xs text-white/40">
            &copy; {year} Gaykhe Builder's and Contractor's — Chintamani Group. All rights reserved.
          </p>
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-colors duration-200 hover:border-[#F5A623]/60 hover:text-[#F5A623]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </motion.footer>
  );
}
