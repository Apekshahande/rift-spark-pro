import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sparkles, ArrowRight, Ruler, BedDouble, Bath, Sun, Check } from 'lucide-react';
import blueprintImg from '../assets/architect_blueprint_floor_plan.jpg';

const STAGES = [
  'Reading your brief',
  'Zoning living spaces',
  'Placing rooms & circulation',
  'Optimizing daylight flow',
  'Rendering floor plan',
];

const PRESETS = [
  {
    id: 'villa',
    label: '3BHK Courtyard Villa',
    prompt: 'A 3-bedroom villa with an open kitchen and a sunlit central courtyard',
    area: '2,450 sq ft',
    beds: '3',
    baths: '3',
    light: '92 / 100',
    plan: [
      { n: 'Living', x: 24, y: 24, w: 190, h: 130, hl: true },
      { n: 'Bedroom 1', x: 222, y: 24, w: 94, h: 130 },
      { n: 'Bedroom 2', x: 324, y: 24, w: 92, h: 130 },
      { n: 'Kitchen', x: 24, y: 162, w: 120, h: 134 },
      { n: 'Courtyard', x: 152, y: 162, w: 90, h: 134, dash: true },
      { n: 'Bedroom 3', x: 250, y: 162, w: 80, h: 134 },
      { n: 'Baths', x: 338, y: 162, w: 78, h: 134 },
    ],
  },
  {
    id: 'duplex',
    label: 'Modern Duplex + Office',
    prompt: 'A 4-bedroom duplex with a quiet home office and a terrace garden',
    area: '3,100 sq ft',
    beds: '4',
    baths: '4',
    light: '88 / 100',
    plan: [
      { n: 'Living', x: 24, y: 24, w: 150, h: 150, hl: true },
      { n: 'Office', x: 182, y: 24, w: 110, h: 90 },
      { n: 'Bedroom 1', x: 300, y: 24, w: 116, h: 90 },
      { n: 'Kitchen', x: 182, y: 122, w: 140, h: 52 },
      { n: 'Bedroom 2', x: 330, y: 122, w: 86, h: 52 },
      { n: 'Terrace', x: 24, y: 182, w: 150, h: 114, dash: true },
      { n: 'Bedroom 3', x: 182, y: 182, w: 110, h: 114 },
      { n: 'Bedroom 4', x: 300, y: 182, w: 116, h: 114 },
    ],
  },
  {
    id: 'apartment',
    label: 'Smart 2BHK Apartment',
    prompt: 'A compact 2-bedroom apartment with a balcony, utility and study nook',
    area: '1,180 sq ft',
    beds: '2',
    baths: '2',
    light: '85 / 100',
    plan: [
      { n: 'Living + Dining', x: 24, y: 24, w: 200, h: 140, hl: true },
      { n: 'Balcony', x: 232, y: 24, w: 80, h: 140, dash: true },
      { n: 'Bedroom 1', x: 320, y: 24, w: 96, h: 140 },
      { n: 'Kitchen', x: 24, y: 172, w: 110, h: 124 },
      { n: 'Bedroom 2', x: 142, y: 172, w: 130, h: 124 },
      { n: 'Bath', x: 280, y: 172, w: 64, h: 124 },
      { n: 'Utility', x: 352, y: 172, w: 64, h: 124 },
    ],
  },
];

function FloorPlan({ preset, genId, reduced }) {
  const rooms = preset?.plan ?? [];
  return (
    <svg
      key={`${preset?.id}-${genId}`}
      viewBox="0 0 440 320"
      className="h-full w-full"
      role="img"
      aria-label={`Generated floor plan: ${preset?.label ?? 'home'}`}
    >
      <motion.rect
        x="14" y="14" width="412" height="292" fill="none"
        stroke="rgba(255,255,255,0.9)" strokeWidth="3" rx="2"
        initial={reduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
      />
      {rooms.map((r, i) => (
        <g key={r.n}>
          <motion.rect
            x={r.x} y={r.y} width={r.w} height={r.h}
            fill={r.hl ? 'rgba(255,199,0,0.12)' : 'rgba(255,255,255,0.03)'}
            stroke={r.hl ? '#F5A623' : 'rgba(255,255,255,0.55)'}
            strokeWidth={r.hl ? 2 : 1.25}
            {...(r.dash ? { strokeDasharray: '6 5' } : {})}
            initial={reduced ? false : r.dash ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
            animate={r.dash ? { opacity: 1 } : { pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 + i * 0.14, ease: 'easeInOut' }}
          />
          <motion.text
            x={r.x + r.w / 2} y={r.y + r.h / 2}
            textAnchor="middle" dominantBaseline="middle"
            fill={r.hl ? '#F5A623' : 'rgba(255,255,255,0.72)'}
            fontSize={r.w < 80 ? 9 : 10.5}
            fontFamily="'Source Sans 3', sans-serif"
            fontWeight="600" letterSpacing="1.2"
            style={{ textTransform: 'uppercase' }}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.9 + i * 0.14 }}
          >
            {String(r.n).toUpperCase()}
          </motion.text>
        </g>
      ))}
    </svg>
  );
}

export default function AIFloorPlannerDemo() {
  const reduced = useReducedMotion();
  const [prompt, setPrompt] = useState(PRESETS[0].prompt);
  const [preset, setPreset] = useState(PRESETS[0]);
  const [status, setStatus] = useState('idle'); // idle | generating | done
  const [stage, setStage] = useState(0);
  const [genId, setGenId] = useState(0);

  const handleGenerate = () => {
    if (status === 'generating') return;
    if (reduced) {
      setStatus('done');
      setGenId((g) => g + 1);
      return;
    }
    setStage(0);
    setStatus('generating');
  };

  useEffect(() => {
    if (status !== 'generating') return undefined;
    const iv = setInterval(() => {
      setStage((s) => Math.min(s + 1, STAGES.length - 1));
    }, 620);
    return () => clearInterval(iv);
  }, [status]);

  useEffect(() => {
    if (status === 'generating' && stage === STAGES.length - 1) {
      const t = setTimeout(() => {
        setStatus('done');
        setGenId((g) => g + 1);
      }, 850);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [status, stage]);

  const pickPreset = (p) => {
    setPreset(p);
    setPrompt(p.prompt);
  };

  const stats = [
    { icon: Ruler, label: 'Total area', value: preset?.area },
    { icon: BedDouble, label: 'Bedrooms', value: preset?.beds },
    { icon: Bath, label: 'Baths', value: preset?.baths },
    { icon: Sun, label: 'Daylight score', value: preset?.light },
  ];

  return (
    <section id="floor-planner" className="relative bg-[#F4F4F4] px-6 py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <motion.div
          className="max-w-3xl"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.2em] text-[#183863]/60">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#F5A623] align-middle" />
            AI Floor Planner
          </p>
          <h2 className="mt-4 font-['Playfair_Display'] text-4xl font-bold leading-[1.1] text-[#183863] md:text-5xl">
            From a sentence to a floor plan, in seconds.
          </h2>
          <p className="mt-5 font-['Source_Sans_3'] text-lg leading-relaxed text-[#393C41]">
            Describe the home you&rsquo;re imagining — the bedrooms, the light, the way you move
            through a morning. Our AI drafts a concept plan you can then refine, one-on-one, with
            our architects.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Controls panel */}
          <motion.div
            className="lg:col-span-5"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex h-full flex-col rounded-[24px] border border-[#EEEEEE] bg-white p-8 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
              <label
                htmlFor="floor-plan-prompt"
                className="font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#5C5E62]"
              >
                Describe your home
              </label>
              <textarea
                id="floor-plan-prompt"
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. A 3-bedroom villa with an open kitchen and a courtyard full of morning light…"
                className="mt-3 w-full resize-none rounded-[16px] border border-[#D0D1D2] bg-white px-4 py-3 font-['Source_Sans_3'] text-[15px] leading-relaxed text-[#171A20] placeholder:text-[#8E8E8E] outline-none transition-all duration-300 focus:border-[#F5A623] focus:ring-4 focus:ring-[#F5A623]/20"
              />

              <p className="mt-6 font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#5C5E62]">
                Or pick a starting point
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(PRESETS ?? []).map((p) => {
                  const active = preset?.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => pickPreset(p)}
                      className={`rounded-[24px] border px-4 py-2 font-['Source_Sans_3'] text-sm font-semibold transition-all duration-300 active:scale-95 ${
                        active
                          ? 'border-[#183863] bg-[#183863] text-white shadow-[0_4px_12px_rgba(21,30,39,0.25)]'
                          : 'border-[#D0D1D2] bg-white text-[#393C41] hover:border-[#183863]/40 hover:bg-[#183863]/5'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>

              <motion.button
                type="button"
                onClick={handleGenerate}
                disabled={status === 'generating'}
                whileHover={status === 'generating' ? undefined : { scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-[24px] bg-[#F5A623] px-8 py-4 font-['Source_Sans_3'] text-base font-semibold text-[#183863] shadow-[0_8px_24px_rgba(255,199,0,0.35)] transition-all duration-300 hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <Sparkles className="h-5 w-5" strokeWidth={2.2} />
                {status === 'generating'
                  ? 'Drafting your plan…'
                  : status === 'done'
                    ? 'Generate again'
                    : 'Generate floor plan'}
              </motion.button>

              <AnimatePresence>
                {status === 'done' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mt-5 flex flex-col gap-3 rounded-[16px] border border-[#F5A623]/40 bg-[#F5A623]/10 px-4 py-3"
                  >
                    <p className="flex items-center gap-2 font-['Source_Sans_3'] text-sm font-semibold text-[#183863]">
                      <Check className="h-4 w-4 text-[#b89300]" strokeWidth={3} />
                      Concept plan ready — refined to scale with our architects.
                    </p>
                    <a
                      href="#lead-capture"
                      className="group inline-flex items-center gap-1.5 font-['Source_Sans_3'] text-sm font-semibold text-[#183863] underline decoration-[#F5A623] decoration-2 underline-offset-4 transition-colors hover:text-black"
                    >
                      Discuss this plan with an architect
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="mt-auto pt-6 font-['Source_Sans_3'] text-xs leading-relaxed text-[#5C5E62]">
                Interactive preview — trained on 10,000+ architect-designed plans. No sign-up
                required.
              </p>
            </div>
          </motion.div>

          {/* Canvas panel */}
          <motion.div
            className="lg:col-span-7"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex h-full flex-col rounded-[24px] bg-[#183863] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] md:p-8">
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-['Source_Sans_3'] text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5A623] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5A623]" />
                  </span>
                  Interactive demo
                </span>
                <span className="truncate font-['Source_Sans_3'] text-sm font-semibold text-white/50">
                  {preset?.label ?? 'Custom plan'}
                </span>
              </div>

              <div className="relative flex-1 overflow-hidden rounded-[16px] bg-[#0e151c]" style={{ aspectRatio: '440 / 320' }}>
                <AnimatePresence mode="wait">
                  {status === 'idle' && (
                    <motion.div
                      key="idle"
                      className="absolute inset-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <img
                        src={blueprintImg}
                        alt="Architectural blueprint preview"
                        className="h-full w-full object-cover opacity-35"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-[#0e151c]/90 via-[#0e151c]/40 to-transparent px-6 text-center">
                        <Sparkles className="h-7 w-7 text-[#F5A623]" strokeWidth={1.8} />
                        <p className="font-['Playfair_Display'] text-2xl font-bold text-white">
                          Your plan renders here
                        </p>
                        <p className="max-w-sm font-['Source_Sans_3'] text-sm leading-relaxed text-white/60">
                          Write a brief or choose a starting point, then press generate.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {status === 'generating' && (
                    <motion.div
                      key="generating"
                      className="absolute inset-0 flex flex-col items-center justify-center gap-6 px-8"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div
                        className="pointer-events-none absolute inset-0 opacity-[0.06]"
                        style={{
                          backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)',
                          backgroundSize: '32px 32px',
                        }}
                      />
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={stage}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.25 }}
                          className="font-['Source_Sans_3'] text-sm font-semibold uppercase tracking-[0.18em] text-[#F5A623]"
                        >
                          {STAGES[stage] ?? STAGES[0]}…
                        </motion.p>
                      </AnimatePresence>
                      <div className="relative h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          className="absolute inset-y-0 left-0 rounded-full bg-[#F5A623]"
                          initial={{ width: '4%' }}
                          animate={{ width: `${((stage + 1) / STAGES.length) * 100}%` }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                        />
                        <motion.div
                          className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                          animate={reduced ? undefined : { x: ['-6rem', '24rem'] }}
                          transition={{ repeat: Infinity, duration: 1.4, ease: 'linear' }}
                        />
                      </div>
                      <p className="font-['Source_Sans_3'] text-xs text-white/40">
                        Simulated locally — your brief never leaves this page
                      </p>
                    </motion.div>
                  )}

                  {status === 'done' && (
                    <motion.div
                      key="done"
                      className="absolute inset-0 p-4 md:p-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <FloorPlan preset={preset} genId={genId} reduced={reduced} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Stats row */}
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 sm:grid-cols-4">
                {stats.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.div
                      key={s.label}
                      initial={reduced ? false : { opacity: 0, y: 10 }}
                      animate={status === 'done' ? { opacity: 1, y: 0 } : { opacity: 0.45, y: 0 }}
                      transition={{ duration: 0.4, delay: status === 'done' ? 1.1 + i * 0.1 : 0 }}
                      className="flex items-center gap-3"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-[#F5A623]">
                        <Icon className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-['Source_Sans_3'] text-sm font-semibold text-white">
                          {status === 'done' ? s.value ?? '—' : '—'}
                        </span>
                        <span className="block font-['Source_Sans_3'] text-[11px] uppercase tracking-[0.12em] text-white/45">
                          {s.label}
                        </span>
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
