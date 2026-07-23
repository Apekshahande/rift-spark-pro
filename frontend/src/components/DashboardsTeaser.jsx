import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, TrendingUp, CalendarClock, Wallet, Bell, ArrowRight, HardHat, Home } from 'lucide-react';
import projectImg from '../assets/modern_house_3d_render.jpg';

const VIEWS = {
  homeowner: {
    label: 'For Homeowners',
    icon: Home,
    headline: 'Watch your home rise, from anywhere.',
    stats: [
      { label: 'Build Progress', value: '68%', icon: TrendingUp },
      { label: 'Budget on Track', value: '₹1.42 Cr', icon: Wallet },
      { label: 'Handover', value: 'Nov 2025', icon: CalendarClock },
    ],
    bars: [35, 52, 68, 61, 74, 82, 68],
    feed: [
      'Slab casting completed — Level 2',
      'Electrical rough-in approved by AI check',
      'Italian marble shipment dispatched',
    ],
  },
  builder: {
    label: 'For Builders',
    icon: HardHat,
    headline: 'Every site, crew and rupee in one view.',
    stats: [
      { label: 'Active Sites', value: '12', icon: LayoutDashboard },
      { label: 'Crew Utilisation', value: '91%', icon: TrendingUp },
      { label: 'Cost Variance', value: '-3.2%', icon: Wallet },
    ],
    bars: [58, 44, 66, 71, 55, 80, 91],
    feed: [
      'Site #7 — material order auto-optimised',
      'Crew reassigned: Whitefield → Hebbal',
      'Weekly AI cost report ready for review',
    ],
  },
};

export default function DashboardsTeaser() {
  const [view, setView] = useState('homeowner');
  const active = VIEWS[view] ?? VIEWS.homeowner;

  const scrollToLead = (e) => {
    e.preventDefault();
    document.getElementById('lead-capture')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="dashboards" className="relative w-full overflow-hidden bg-[#183863] py-24 md:py-32">
      {/* soft gold under-light */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-[#F5A623]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="font-['Source Sans 3'] text-xs font-semibold uppercase tracking-[0.18em] text-[#F5A623]">
            Coming Soon — Client &amp; Builder Dashboards
          </p>
          <h2 className="mt-4 font-['Playfair Display'] text-4xl font-extrabold leading-tight text-white md:text-5xl">
            Your entire project, at a glance.
          </h2>
          <p className="mt-5 font-['Source Sans 3'] text-lg leading-relaxed text-white/70">
            A command centre for your build — live budgets, timelines, site updates and AI
            insights. Here&apos;s a first look at what&apos;s taking shape.
          </p>
        </motion.div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          {/* Mock dashboard frame */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-3 shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
          >
            <div className="rounded-2xl bg-[#0f151c] p-5 md:p-6">
              {/* window chrome */}
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F5A623]/60" />
                </div>
                <span className="flex items-center gap-1.5 font-['Source Sans 3'] text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
                  <Bell className="h-3 w-3" /> Preview
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={view}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* project strip */}
                  <div className="mt-5 flex items-center gap-4">
                    <img
                      src={projectImg}
                      alt="Active project render"
                      className="h-14 w-14 rounded-xl object-cover ring-1 ring-white/10"
                    />
                    <div>
                      <p className="font-['Playfair Display'] text-base font-bold text-white">
                        {view === 'homeowner' ? 'Villa Aurelia' : 'Portfolio Overview'}
                      </p>
                      <p className="font-['Source Sans 3'] text-xs text-white/50">
                        {active.headline}
                      </p>
                    </div>
                  </div>

                  {/* stat tiles */}
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {(active.stats ?? []).map((s) => (
                      <div key={s.label} className="rounded-xl bg-white/[0.05] p-3.5 ring-1 ring-white/10">
                        <s.icon className="h-4 w-4 text-[#F5A623]" />
                        <p className="mt-2 font-['Playfair Display'] text-lg font-bold text-white">{s.value}</p>
                        <p className="font-['Source Sans 3'] text-[10px] font-semibold uppercase tracking-[0.08em] text-white/45">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* mini bar chart */}
                  <div className="mt-4 rounded-xl bg-white/[0.05] p-4 ring-1 ring-white/10">
                    <div className="flex h-20 items-end gap-2">
                      {(active.bars ?? []).map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: 'easeOut' }}
                          className={`flex-1 rounded-t ${i === (active.bars?.length ?? 0) - 1 ? 'bg-[#F5A623]' : 'bg-white/20'}`}
                        />
                      ))}
                    </div>
                    <p className="mt-2 font-['Source Sans 3'] text-[10px] uppercase tracking-[0.12em] text-white/40">
                      Weekly progress velocity
                    </p>
                  </div>

                  {/* activity feed */}
                  <ul className="mt-4 space-y-2">
                    {(active.feed ?? []).map((item) => (
                      <li key={item} className="flex items-center gap-2.5 font-['Source Sans 3'] text-sm text-white/65">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5A623]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Copy + view toggle + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="inline-flex rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10">
              {Object.entries(VIEWS).map(([key, v]) => (
                <button
                  key={key}
                  onClick={() => setView(key)}
                  className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-['Source Sans 3'] text-sm font-semibold transition-all duration-300 active:scale-95 ${
                    view === key ? 'bg-[#F5A623] text-[#183863] shadow-md' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <v.icon className="h-4 w-4" />
                  {v.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.h3
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="mt-8 font-['Playfair Display'] text-2xl font-bold text-white md:text-3xl"
              >
                {active.headline}
              </motion.h3>
            </AnimatePresence>

            <p className="mt-4 font-['Source Sans 3'] leading-relaxed text-white/65">
              Dashboards are in private preview with select clients. Join the list and we&apos;ll
              walk you through it personally during your free consultation.
            </p>

            <a
              href="#lead-capture"
              onClick={scrollToLead}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#F5A623] px-8 py-3 font-['Source Sans 3'] text-sm font-semibold text-[#183863] shadow-md transition-all duration-300 hover:brightness-105 hover:shadow-lg active:scale-95"
            >
              Request Early Access
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-3 font-['Source Sans 3'] text-xs text-white/40">
              No account needed — just tell us where to reach you.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
