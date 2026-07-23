import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, animate } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Home,
  MapPin,
  Ruler,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import estimatorImg from '../assets/luxury_modern_house_exterior.jpg';

const FINISH_TIERS = [
  { id: 'essential', label: 'Essential', rate: 1500, blurb: 'Quality essentials, smart value' },
  { id: 'premium', label: 'Premium', rate: 2400, blurb: 'Designer finishes, smart-home ready' },
  { id: 'luxury', label: 'Luxury', rate: 3850, blurb: 'Bespoke everything, resort-grade' },
];

const LOCATIONS = [
  { id: 'suburban', label: 'Suburban', mult: 1.0 },
  { id: 'urban', label: 'Urban', mult: 1.14 },
  { id: 'metro', label: 'Metro Prime', mult: 1.32 },
];

const HOME_TYPES = [
  { id: 'villa', label: 'Villa', mult: 1.0 },
  { id: 'townhouse', label: 'Townhouse', mult: 0.95 },
  { id: 'apartment', label: 'Apartment', mult: 0.88 },
];

const fmt = (n) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(n ?? 0));

const fmtShort = (n) => {
  const v = Math.round(n ?? 0);
  return v >= 1_00_00_000 ? `₹${(v / 1_00_00_000).toFixed(2)} Cr` : `₹${(v / 1_00_000).toFixed(1)} L`;
};

export default function AICostEstimatorDemo() {
  const [area, setArea] = useState(2800);
  const [tierId, setTierId] = useState('premium');
  const [locId, setLocId] = useState('urban');
  const [typeId, setTypeId] = useState('villa');

  const tier = FINISH_TIERS.find((t) => t.id === tierId) ?? FINISH_TIERS[1];
  const loc = LOCATIONS.find((l) => l.id === locId) ?? LOCATIONS[1];
  const homeType = HOME_TYPES.find((h) => h.id === typeId) ?? HOME_TYPES[0];

  const estimate = useMemo(
    () => area * tier.rate * loc.mult * homeType.mult,
    [area, tier, loc, homeType]
  );

  const tierIdx = FINISH_TIERS.findIndex((t) => t.id === tierId);
  const timelineMonths = Math.round(6 + area / 1500 + tierIdx * 2);
  const confidence = Math.min(
    97,
    90 + tierIdx + LOCATIONS.findIndex((l) => l.id === locId) + HOME_TYPES.findIndex((h) => h.id === typeId)
  );

  // Animated count-up for the headline estimate
  const [display, setDisplay] = useState(estimate);
  const prevRef = useRef(estimate);
  useEffect(() => {
    const from = prevRef.current;
    const controls = animate(from, estimate, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });
    prevRef.current = estimate;
    return () => controls.stop();
  }, [estimate]);

  const scrollToLead = () => {
    const el = document.getElementById('lead-capture');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="cost-estimator" className="relative overflow-hidden bg-[#f4f4f4] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="flex items-center gap-2 font-['Source Sans 3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#5c5e62]">
            <Sparkles className="h-4 w-4 text-[#F5A623]" />
            AI Cost Estimator
          </p>
          <h2 className="mt-4 font-['Playfair Display'] text-4xl font-bold leading-tight text-[#183863] sm:text-5xl">
            Know your build cost in seconds.
          </h2>
          <p className="mt-4 font-['Source Sans 3'] text-lg leading-relaxed text-[#393c41]">
            Slide, tap, done. Our AI benchmarks thousands of completed projects to price your
            dream home instantly — no spreadsheets, no waiting on callbacks.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Controls card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.1 }}
            className="rounded-[24px] bg-white p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:p-10 lg:col-span-7"
          >
            {/* Area slider */}
            <div>
              <div className="flex items-end justify-between">
                <label className="flex items-center gap-2 font-['Source Sans 3'] text-sm font-semibold text-[#183863]">
                  <Ruler className="h-4 w-4 text-[#5c5e62]" />
                  Home size
                </label>
                <span className="font-['Playfair Display'] text-2xl font-bold text-[#183863]">
                  {area.toLocaleString()}{' '}
                  <span className="font-['Source Sans 3'] text-sm font-normal text-[#5c5e62]">sq ft</span>
                </span>
              </div>
              <input
                type="range"
                min={800}
                max={10000}
                step={50}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                aria-label="Home size in square feet"
                className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#eeeeee] accent-[#F5A623]"
              />
              <div className="mt-2 flex justify-between font-['Source Sans 3'] text-xs text-[#8e8e8e]">
                <span>800 sq ft</span>
                <span>10,000 sq ft</span>
              </div>
            </div>

            {/* Finish level */}
            <div className="mt-10">
              <p className="font-['Source Sans 3'] text-sm font-semibold text-[#183863]">Finish level</p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {FINISH_TIERS.map((t) => {
                  const active = t.id === tierId;
                  return (
                    <motion.button
                      key={t.id}
                      type="button"
                      onClick={() => setTierId(t.id)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                        active
                          ? 'border-[#183863] bg-[#183863] text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)]'
                          : 'border-[#e5e5e5] bg-white text-[#183863] hover:border-[#183863]/40'
                      }`}
                    >
                      <span className="flex items-center gap-2 font-['Source Sans 3'] text-sm font-semibold">
                        <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-[#F5A623]' : 'bg-[#d0d1d2]'}`} />
                        {t.label}
                      </span>
                      <span className={`mt-1 block font-['Source Sans 3'] text-xs leading-snug ${active ? 'text-white/70' : 'text-[#8e8e8e]'}`}>
                        {t.blurb}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div className="mt-10">
              <p className="flex items-center gap-2 font-['Source Sans 3'] text-sm font-semibold text-[#183863]">
                <MapPin className="h-4 w-4 text-[#5c5e62]" />
                Location
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {LOCATIONS.map((l) => {
                  const active = l.id === locId;
                  return (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLocId(l.id)}
                      className={`rounded-full px-6 py-2.5 font-['Source Sans 3'] text-sm font-semibold transition-all duration-300 active:scale-95 ${
                        active
                          ? 'bg-[#F5A623] text-[#183863] shadow-[0_4px_12px_rgba(0,0,0,0.15)]'
                          : 'border border-[#e5e5e5] bg-white text-[#393c41] hover:border-[#183863]/40'
                      }`}
                    >
                      {l.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Home type segmented control */}
            <div className="mt-10">
              <p className="flex items-center gap-2 font-['Source Sans 3'] text-sm font-semibold text-[#183863]">
                <Home className="h-4 w-4 text-[#5c5e62]" />
                Home type
              </p>
              <div className="mt-3 inline-flex rounded-full bg-[#f4f4f4] p-1">
                {HOME_TYPES.map((h) => {
                  const active = h.id === typeId;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setTypeId(h.id)}
                      className={`rounded-full px-5 py-2 font-['Source Sans 3'] text-sm font-semibold transition-all duration-300 active:scale-95 ${
                        active ? 'bg-white text-[#183863] shadow-[0_1px_3px_rgba(0,0,0,0.1)]' : 'text-[#5c5e62] hover:text-[#183863]'
                      }`}
                    >
                      {h.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Result card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.2 }}
            className="relative overflow-hidden rounded-[24px] bg-[#183863] text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] lg:col-span-5"
          >
            <img
              src={estimatorImg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#183863]/80 via-[#183863]/90 to-[#183863]" />

            <div className="relative flex h-full flex-col p-8 sm:p-10">
              <p className="font-['Source Sans 3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#F5A623]">
                Your instant estimate
              </p>

              <p className="mt-4 font-['Playfair Display'] text-5xl font-bold leading-none sm:text-6xl">
                {fmt(display)}
              </p>
              <p className="mt-3 font-['Source Sans 3'] text-sm text-white/70">
                Typical range {fmtShort(estimate * 0.92)} – {fmtShort(estimate * 1.08)}
              </p>

              <div className="my-6 h-px bg-white/15" />

              <div className="space-y-4 font-['Source Sans 3'] text-sm">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-white/70">
                    <TrendingUp className="h-4 w-4 text-[#F5A623]" />
                    Rate
                  </span>
                  <span className="font-semibold text-white">
                    ₹{tier.rate.toLocaleString('en-IN')} / sq ft · {tier.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-white/70">
                    <Clock className="h-4 w-4 text-[#F5A623]" />
                    Est. timeline
                  </span>
                  <span className="font-semibold text-white">~{timelineMonths} months</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-white/70">
                    <MapPin className="h-4 w-4 text-[#F5A623]" />
                    Market
                  </span>
                  <span className="font-semibold text-white">{loc.label}</span>
                </div>
              </div>

              {/* AI confidence */}
              <div className="mt-6">
                <div className="flex items-center justify-between font-['Source Sans 3'] text-xs text-white/60">
                  <span>AI confidence</span>
                  <span>{confidence}%</span>
                </div>
                <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full bg-[#F5A623]"
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  <motion.div
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    animate={{ x: ['-100%', '300%'] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
              </div>

              <div className="mt-auto pt-8">
                <motion.button
                  type="button"
                  onClick={scrollToLead}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F5A623] px-8 py-3 font-['Source Sans 3'] text-sm font-semibold text-[#183863] transition-all duration-300 hover:brightness-105 active:scale-95"
                >
                  Get my detailed estimate
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
                <p className="mt-4 flex items-center justify-center gap-2 font-['Source Sans 3'] text-xs text-white/60">
                  <ShieldCheck className="h-4 w-4 text-[#F5A623]" />
                  Free detailed quote — no obligation
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
