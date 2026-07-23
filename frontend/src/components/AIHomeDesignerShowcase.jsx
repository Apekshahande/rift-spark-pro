import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Loader2, Shuffle, Check } from 'lucide-react';

import interiorImg from '../assets/modern_home_interior_living_room.jpg';
import villaNightImg from '../assets/modern_villa_architecture_night.jpg';
import poolImg from '../assets/luxury_home_swimming_pool.jpg';
import exteriorImg from '../assets/luxury_modern_house_exterior.jpg';
import renderImg from '../assets/modern_house_3d_render.jpg';

const DESIGNS = [
  {
    prompt: 'Sunlit minimalist living room with oak floors, linen sofas and soft morning light',
    image: interiorImg,
    style: 'Scandinavian Minimal',
    room: 'Living Room',
    palette: ['#f3ede2', '#d9c7a7', '#8a7355', '#2f2a24'],
  },
  {
    prompt: 'Modern villa exterior at dusk — glass, concrete and a warm interior glow',
    image: villaNightImg,
    style: 'Contemporary Villa',
    room: 'Exterior · Night',
    palette: ['#101820', '#33414f', '#c8a24a', '#f2e7cf'],
  },
  {
    prompt: 'Resort-style backyard with an infinity pool and a travertine sun terrace',
    image: poolImg,
    style: 'Resort Luxe',
    room: 'Outdoor Living',
    palette: ['#e9f4f4', '#7fb3b0', '#c9b58a', '#20303c'],
  },
  {
    prompt: 'Clean-lined modern facade, flat roof and floor-to-ceiling windows',
    image: exteriorImg,
    style: 'Modern Facade',
    room: 'Exterior · Day',
    palette: ['#f5f5f3', '#cfd4d8', '#5f6b76', '#183863'],
  },
  {
    prompt: 'Photorealistic 3D concept of a compact smart home with warm wood cladding',
    image: renderImg,
    style: 'Concept Render',
    room: 'Full Home',
    palette: ['#eef0ee', '#b7c0b4', '#7d6a4f', '#232a30'],
  },
];

const stats = [
  { value: '40+', label: 'Design styles' },
  { value: '4K', label: 'Render quality' },
  { value: '∞', label: 'Variations' },
];

export default function AIHomeDesignerShowcase() {
  const [prompt, setPrompt] = useState(DESIGNS[0].prompt);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hint, setHint] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const active = DESIGNS[activeIndex] ?? DESIGNS[0];

  const runGeneration = (targetIndex) => {
    if (isGenerating) return;
    setIsGenerating(true);
    setHint('');
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setActiveIndex(targetIndex);
      setIsGenerating(false);
    }, 1500);
  };

  const handleChip = (index) => {
    setPrompt(DESIGNS[index].prompt);
    runGeneration(index);
  };

  const handleGenerate = () => {
    if (!prompt.trim()) {
      setHint('Describe your space first — or tap a suggestion below.');
      return;
    }
    const exact = DESIGNS.findIndex(
      (d) => d.prompt.toLowerCase() === prompt.trim().toLowerCase()
    );
    const next =
      exact >= 0 && exact !== activeIndex
        ? exact
        : (activeIndex + 1 + (prompt.trim().length % (DESIGNS.length - 1))) % DESIGNS.length;
    runGeneration(next === activeIndex ? (next + 1) % DESIGNS.length : next);
  };

  const handleShuffle = () => {
    if (isGenerating) return;
    let next = activeIndex;
    while (next === activeIndex) {
      next = Math.floor(Math.random() * DESIGNS.length);
    }
    setPrompt(DESIGNS[next].prompt);
    runGeneration(next);
  };

  return (
    <section id="home-designer" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header — asymmetric, left-aligned */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#F5A623]" />
              <span className="font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#5C5E62]">
                AI Home Designer
              </span>
            </div>
            <h2 className="font-['Playfair_Display'] text-4xl font-extrabold leading-[1.1] text-[#183863] md:text-5xl">
              Describe it in a sentence.
              <br />
              <span className="italic">Watch it become home.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-['Source_Sans_3'] text-base leading-relaxed text-[#5C5E62] lg:text-lg">
              Type the space you imagine — our AI composes architecture, light,
              materials and palette into a photoreal concept in seconds. Try a
              suggestion or write your own.
            </p>
          </div>
        </motion.div>

        {/* Bento grid: prompt panel + result canvas */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Prompt panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -2 }}
            className="flex flex-col rounded-3xl border border-[#eeeeee] bg-white p-8 shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] lg:col-span-5"
          >
            <label
              htmlFor="designer-prompt"
              className="mb-3 font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#5C5E62]"
            >
              Describe your space
            </label>
            <textarea
              id="designer-prompt"
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
                if (hint) setHint('');
              }}
              rows={4}
              placeholder="e.g. A double-height living room with a stone fireplace…"
              className="w-full resize-none rounded-2xl border border-[#d0d1d2] bg-[#fafafa] p-4 font-['Source_Sans_3'] text-[15px] leading-relaxed text-[#183863] outline-none transition-all duration-300 placeholder:text-[#8e8e8e] focus:border-[#183863] focus:bg-white focus:ring-2 focus:ring-[#F5A623]/40"
            />
            {hint && (
              <p className="mt-2 font-['Source_Sans_3'] text-sm font-semibold text-[#a07d00]">
                {hint}
              </p>
            )}

            <div className="mt-5">
              <p className="mb-3 font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#5C5E62]">
                Suggested prompts
              </p>
              <div className="flex flex-wrap gap-2">
                {DESIGNS.map((d, i) => (
                  <button
                    key={d.style}
                    type="button"
                    onClick={() => handleChip(i)}
                    className={`rounded-full border px-4 py-2 text-left font-['Source_Sans_3'] text-[13px] font-semibold transition-all duration-200 active:scale-95 ${
                      i === activeIndex && !isGenerating
                        ? 'border-[#183863] bg-[#183863] text-white'
                        : 'border-[#d0d1d2] bg-white text-[#393c41] hover:border-[#183863] hover:bg-[#f7f6f2]'
                    }`}
                  >
                    {d.style}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-8">
              <div className="flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 rounded-3xl bg-[#183863] px-8 py-3 font-['Source_Sans_3'] text-[15px] font-semibold text-white transition-all duration-300 hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isGenerating ? (
                    <Loader2 className="h-4 w-4 animate-spin text-[#F5A623]" />
                  ) : (
                    <Sparkles className="h-4 w-4 text-[#F5A623]" />
                  )}
                  {isGenerating ? 'Designing…' : 'Generate design'}
                  {!isGenerating && <ArrowRight className="h-4 w-4" />}
                </motion.button>
                <button
                  type="button"
                  onClick={handleShuffle}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-2 rounded-3xl border border-[#183863] px-6 py-3 font-['Source_Sans_3'] text-[15px] font-semibold text-[#183863] transition-all duration-300 hover:bg-[#183863]/5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Shuffle className="h-4 w-4" />
                  Surprise me
                </button>
              </div>
              <p className="mt-3 font-['Source_Sans_3'] text-xs text-[#8e8e8e]">
                Interactive preview — generated locally in your browser, no
                account needed.
              </p>

              <div className="mt-6 grid grid-cols-3 divide-x divide-[#eeeeee] border-t border-[#eeeeee] pt-6">
                {stats.map((s) => (
                  <div key={s.label} className="px-4 first:pl-0">
                    <p className="font-['Playfair_Display'] text-2xl font-bold text-[#183863]">
                      {s.value}
                    </p>
                    <p className="mt-1 font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.12em] text-[#5C5E62]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Result canvas */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.005 }}
            className="relative min-h-[420px] overflow-hidden rounded-3xl bg-[#183863] shadow-[0_8px_24px_rgba(0,0,0,0.2)] lg:col-span-7 lg:min-h-[560px]"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeIndex}
                src={active.image}
                alt={`${active.style} — ${active.room}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            {/* Generation shimmer overlay */}
            <AnimatePresence>
              {isGenerating && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#183863]/70"
                >
                  <motion.div
                    aria-hidden
                    animate={{ x: ['-100%', '200%'] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <Loader2 className="h-8 w-8 animate-spin text-[#F5A623]" />
                  <p className="mt-4 font-['Source_Sans_3'] text-sm font-semibold uppercase tracking-[0.18em] text-white/90">
                    Composing your space…
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Result meta bar */}
            <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#183863]/90 via-[#183863]/50 to-transparent p-6 pt-16 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-3 py-1">
                    <Check className="h-3 w-3 text-[#183863]" />
                    <span className="font-['Source_Sans_3'] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#183863]">
                      Design ready
                    </span>
                  </div>
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-white md:text-3xl">
                    {active.style}
                  </h3>
                  <p className="mt-1 font-['Source_Sans_3'] text-sm font-semibold uppercase tracking-[0.14em] text-white/70">
                    {active.room}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="mr-1 font-['Source_Sans_3'] text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                    Palette
                  </span>
                  {(active.palette ?? []).map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      style={{ backgroundColor: hex }}
                      className="h-6 w-6 rounded-full border border-white/40 shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
