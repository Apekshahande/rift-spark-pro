import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { LayoutGrid, Sparkles, Calculator, Mic, ArrowUpRight, Check } from 'lucide-react';
import blueprintImg from '../assets/architect_blueprint_floor_plan.jpg';
import designerImg from '../assets/modern_house_3d_render.jpg';

const PROMPTS = [
  { label: 'Modern Villa · 3 Bed', rooms: '3 Bed · 3 Bath', area: '2,450 sq ft', style: 'Modern Minimal' },
  { label: 'Duplex + Home Office', rooms: '4 Bed · 3 Bath · Office', area: '3,120 sq ft', style: 'Contemporary' },
  { label: 'Open-Plan Penthouse', rooms: '2 Bed · 2 Bath · Terrace', area: '1,980 sq ft', style: 'Urban Luxe' },
];

const TIERS = [
  { name: 'Essential', rate: 1500 },
  { name: 'Premium', rate: 2100 },
  { name: 'Luxury', rate: 3200 },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

function Tile({ className = '', children }) {
  return (
    <motion.div
      variants={item}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group relative overflow-hidden rounded-3xl shadow-[0_1px_3px_rgba(21,30,39,0.08)] transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(21,30,39,0.16)] ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function AIFeaturesShowcase() {
  const reduceMotion = useReducedMotion();
  const [promptIdx, setPromptIdx] = useState(0);
  const [generating, setGenerating] = useState(false);
  const timerRef = useRef(null);
  const [area, setArea] = useState(2400);
  const [tier, setTier] = useState('Premium');
  const [listening, setListening] = useState(false);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const rate = TIERS.find((t) => t.name === tier)?.rate ?? 210;
  const estimate = area * rate;
  const result = PROMPTS[promptIdx] ?? PROMPTS[0];

  const runPrompt = (idx) => {
    if (generating || idx === promptIdx) return;
    clearTimeout(timerRef.current);
    setGenerating(true);
    // Purely client-side demo state — swaps between local preset results, no network call.
    timerRef.current = setTimeout(() => {
      setPromptIdx(idx);
      setGenerating(false);
    }, 650);
  };

  return (
    <section id="features" className="bg-[#F4F4F4] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header — asymmetric, left headline / right copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-12 grid items-end gap-6 md:grid-cols-2"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#F5A623]" />
              <span className="font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#5C5E62]">
                The AI Suite
              </span>
            </div>
            <h2 className="font-['Playfair_Display'] text-4xl font-extrabold leading-[1.1] text-[#183863] sm:text-5xl">
              Intelligence in every square foot
            </h2>
          </div>
          <p className="font-['Source_Sans_3'] text-base leading-relaxed text-[#5C5E62] md:max-w-md md:justify-self-end">
            Four purpose-built AI tools that take you from first sketch to final estimate — plan layouts, design
            interiors, price the build, and ask questions by voice. Try them right here.
          </p>
        </motion.div>

        {/* Bento grid — unequal tiles */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[248px] lg:grid-cols-4 lg:gap-5"
        >
          {/* AI Floor Planner — large 2x2 tile with interactive prompt chips */}
          <Tile className="min-h-[500px] border border-[#E9E7E1] bg-white sm:col-span-2 lg:row-span-2 lg:min-h-0">
            <img
              src={blueprintImg}
              alt="AI-generated architectural floor plan"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#183863] via-[#183863]/55 to-[#183863]/5" />
            <div className="relative flex h-full flex-col justify-end p-6 lg:p-8">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F5A623]">
                <LayoutGrid className="h-5 w-5 text-[#183863]" />
              </div>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-white lg:text-3xl">AI Floor Planner</h3>
              <p className="mt-2 max-w-md font-['Source_Sans_3'] text-sm leading-relaxed text-white/75">
                Describe your home in one line — get a dimensioned, build-ready floor plan in seconds.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {PROMPTS.map((p, i) => (
                  <button
                    key={p.label}
                    onClick={() => runPrompt(i)}
                    className={`rounded-full px-4 py-1.5 font-['Source_Sans_3'] text-xs font-semibold transition-all duration-300 active:scale-95 ${
                      i === promptIdx && !generating
                        ? 'bg-[#F5A623] text-[#183863]'
                        : 'border border-white/30 bg-white/5 text-white/85 hover:bg-white/15'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="mt-4 min-h-[96px]">
                <AnimatePresence mode="wait">
                  {generating ? (
                    <motion.div
                      key="generating"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="rounded-2xl bg-white p-4"
                    >
                      <div className="flex items-center gap-2">
                        <motion.span
                          className="h-2 w-2 rounded-full bg-[#F5A623]"
                          animate={reduceMotion ? {} : { scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        />
                        <span className="font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.14em] text-[#5C5E62]">
                          Generating plan…
                        </span>
                      </div>
                      <div className="mt-3 space-y-2">
                        <motion.div
                          className="h-2.5 w-3/4 rounded bg-[#E9E7E1]"
                          animate={reduceMotion ? {} : { opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.9, repeat: Infinity }}
                        />
                        <motion.div
                          className="h-2.5 w-1/2 rounded bg-[#E9E7E1]"
                          animate={reduceMotion ? {} : { opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: 0.15 }}
                        />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={promptIdx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.3 }}
                      className="rounded-2xl bg-white p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.14em] text-[#183863]">
                          <Check className="h-3.5 w-3.5 text-[#F5A623]" /> Plan ready
                        </span>
                        <span className="font-['Source_Sans_3'] text-[11px] text-[#8E8E8E]">Demo preview</span>
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {[['Layout', result.rooms], ['Area', result.area], ['Style', result.style]].map(([k, v]) => (
                          <div key={k}>
                            <div className="font-['Source_Sans_3'] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8E8E8E]">
                              {k}
                            </div>
                            <div className="mt-0.5 font-['Source_Sans_3'] text-[13px] font-semibold leading-tight text-[#183863]">
                              {v}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Tile>

          {/* AI Home Designer — wide image tile */}
          <Tile className="min-h-[260px] border border-[#E9E7E1] bg-white sm:col-span-2 lg:min-h-0">
            <img
              src={designerImg}
              alt="Photorealistic AI-designed modern home render"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#183863]/90 via-[#183863]/25 to-transparent" />
            <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white opacity-0 transition-all duration-300 group-hover:opacity-100">
              <ArrowUpRight className="h-4 w-4 text-[#183863]" />
            </div>
            <div className="relative flex h-full flex-col justify-end p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5A623]">
                <Sparkles className="h-5 w-5 text-[#183863]" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-white lg:text-2xl">AI Home Designer</h3>
              <p className="mt-1.5 font-['Source_Sans_3'] text-sm text-white/75">
                Photoreal interiors &amp; exteriors from a single prompt — 40+ curated styles.
              </p>
            </div>
          </Tile>

          {/* AI Cost Estimator — live client-side mini calculator */}
          <Tile className="min-h-[248px] border border-[#E9E7E1] bg-white lg:min-h-0">
            <div className="flex h-full flex-col p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#183863]">
                  <Calculator className="h-4 w-4 text-[#F5A623]" />
                </div>
                <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#183863]">Cost Estimator</h3>
              </div>
              <div className="mt-4 flex items-center justify-between font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.12em] text-[#8E8E8E]">
                <span>Built-up area</span>
                <span className="text-[#183863]">{area.toLocaleString('en-US')} sq ft</span>
              </div>
              <input
                type="range"
                min={600}
                max={5000}
                step={50}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                aria-label="Built-up area in square feet"
                className="mt-2 w-full accent-[#F5A623]"
              />
              <div className="mt-3 flex gap-1.5">
                {TIERS.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setTier(t.name)}
                    className={`flex-1 rounded-full border px-2 py-1 font-['Source_Sans_3'] text-[11px] font-semibold transition-all duration-200 active:scale-95 ${
                      tier === t.name
                        ? 'border-[#183863] bg-[#183863] text-white'
                        : 'border-[#E3E1DA] text-[#5C5E62] hover:border-[#183863]/40'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
              <div className="mt-auto pt-4">
                <div className="font-['Source_Sans_3'] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E8E8E]">
                  Indicative build cost
                </div>
                <motion.div
                  key={estimate}
                  initial={{ opacity: 0.35 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.15 }}
                  className="font-['Playfair_Display'] text-[26px] font-extrabold leading-tight text-[#183863]"
                >
                  ₹{estimate.toLocaleString('en-IN')}
                </motion.div>
              </div>
            </div>
          </Tile>

          {/* AI Voice Assistant — dark navy tile with mic toggle + waveform */}
          <Tile className="min-h-[248px] bg-[#183863] lg:min-h-0">
            <div className="flex h-full flex-col p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-['Playfair_Display'] text-lg font-bold text-white">Voice Assistant</h3>
                <button
                  onClick={() => setListening((v) => !v)}
                  aria-pressed={listening}
                  aria-label="Toggle voice assistant demo"
                  className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 active:scale-90 ${
                    listening ? 'bg-white ring-4 ring-[#F5A623]/25' : 'bg-[#F5A623] hover:brightness-105'
                  }`}
                >
                  <Mic className="h-5 w-5 text-[#183863]" />
                </button>
              </div>
              <div className="mt-4 flex h-8 items-end gap-1">
                {[...Array(12)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="w-1 rounded-full bg-[#F5A623]"
                    style={{ height: '22%' }}
                    animate={
                      listening && !reduceMotion
                        ? { height: ['22%', `${35 + ((i * 37) % 60)}%`, '22%'] }
                        : { height: '22%' }
                    }
                    transition={
                      listening
                        ? { duration: 0.7 + (i % 4) * 0.12, repeat: Infinity, ease: 'easeInOut', delay: i * 0.05 }
                        : { duration: 0.3 }
                    }
                  />
                ))}
              </div>
              <div className="mt-auto pt-3">
                <AnimatePresence mode="wait">
                  {listening ? (
                    <motion.p
                      key="question"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="font-['Source_Sans_3'] text-[13px] italic leading-snug text-white/85"
                    >
                      “Estimate a 2,400 sq ft modern villa.”
                    </motion.p>
                  ) : (
                    <motion.p
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="font-['Source_Sans_3'] text-[13px] leading-snug text-white/55"
                    >
                      Tap the mic — plans, costs &amp; timelines, answered hands-free.
                    </motion.p>
                  )}
                </AnimatePresence>
                <AnimatePresence>
                  {listening && (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.35, duration: 0.3 }}
                      className="mt-2 font-['Source_Sans_3'] text-[13px] font-semibold text-[#F5A623]"
                    >
                      ≈ ₹50,40,000 · Premium finish
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Tile>
        </motion.div>
      </div>
    </section>
  );
}
