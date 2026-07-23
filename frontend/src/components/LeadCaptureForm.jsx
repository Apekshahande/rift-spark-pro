import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, ShieldCheck, Clock, Award } from 'lucide-react';
import houseImg from '../assets/luxury_modern_house_exterior.jpg';

const initialForm = { name: '', phone: '', email: '', city: '' };

const trustPoints = [
  { icon: ShieldCheck, text: 'No obligation — expert advice first, always' },
  { icon: Clock, text: 'A specialist responds within 24 hours' },
  { icon: Award, text: '120+ premium homes designed & delivered' },
];

function Field({ label, error, ...props }) {
  return (
    <div>
      <label className="mb-1.5 block font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.08em] text-[#5C5E62]">
        {label}
      </label>
      <input
        {...props}
        className={`w-full rounded-xl border bg-white px-5 py-3.5 font-['Source_Sans_3'] text-base text-[#183863] placeholder-[#8E8E8E] outline-none transition-all duration-300 focus:border-[#F5A623] focus:ring-4 focus:ring-[#F5A623]/25 ${
          error ? 'border-red-400' : 'border-[#D0D1D2]'
        }`}
      />
      {error && (
        <p className="mt-1.5 font-['Source_Sans_3'] text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

export default function LeadCaptureForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your full name';
    if (!form.phone.trim()) e.phone = 'Please enter your phone number';
    else if (!/^[+\d][\d\s()-]{6,}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number';
    if (!form.email.trim()) e.email = 'Please enter your email address';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email address';
    if (!form.city.trim()) e.city = 'Please enter your city';
    return e;
  };

  const handleChange = (field) => (ev) => {
    setForm((f) => ({ ...f, [field]: ev.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setSubmitted(true);
  };

  const reset = () => {
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="lead-capture" className="relative overflow-hidden bg-[#F4F4F4] py-24">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.05fr_1fr]">
        {/* Left — copy, trust, image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.2em] text-[#b89400]">
            Get started
          </p>
          <h2 className="mt-3 font-['Playfair_Display'] text-4xl font-extrabold leading-tight text-[#183863] sm:text-5xl">
            Let's design the home you've been imagining.
          </h2>
          <p className="mt-5 max-w-md font-['Source_Sans_3'] text-lg leading-relaxed text-[#5C5E62]">
            Tell us where you're building and our architects will walk you through
            AI-generated floor plans, instant cost estimates, and a clear path to
            breaking ground — free.
          </p>

          <ul className="mt-8 space-y-4">
            {trustPoints.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5A623]/15 text-[#b89400]">
                  <Icon size={18} strokeWidth={2.2} />
                </span>
                <span className="font-['Source_Sans_3'] text-base font-medium text-[#393C41]">{text}</span>
              </li>
            ))}
          </ul>

          <div className="relative mt-10 hidden max-w-md lg:block">
            <img
              src={houseImg}
              alt="Luxury modern home exterior"
              className="h-60 w-full rounded-[24px] object-cover shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
            />
            <div className="absolute -bottom-4 left-6 rounded-2xl bg-white px-5 py-3 shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
              <p className="font-['Playfair_Display'] text-xl font-bold text-[#183863]">4.9 / 5</p>
              <p className="font-['Source_Sans_3'] text-xs font-semibold uppercase tracking-[0.08em] text-[#5C5E62]">
                Rated by 200+ homeowners
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right — form card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.12 }}
          whileHover={{ y: -4 }}
          className="rounded-[40px] border border-[#EEEEEE] bg-white p-8 shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:p-10"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="flex min-h-[420px] flex-col items-center justify-center text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5A623]/15 text-[#b89400]">
                <CheckCircle size={34} strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 font-['Playfair_Display'] text-3xl font-bold text-[#183863]">
                Thank you{form.name ? `, ${form.name.split(' ')[0]}` : ''}.
              </h3>
              <p className="mt-3 max-w-sm font-['Source_Sans_3'] text-base leading-relaxed text-[#5C5E62]">
                Your consultation request is in. One of our design specialists in{' '}
                <span className="font-semibold text-[#183863]">{form.city}</span> will reach
                out within 24 hours to schedule your free session.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-8 rounded-3xl border border-[#183863]/20 bg-transparent px-8 py-3 font-['Source_Sans_3'] text-sm font-semibold text-[#183863] transition-all duration-300 hover:bg-[#183863]/5 active:scale-95"
              >
                Submit another request
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#183863]">
                Book your free consultation
              </h3>
              <p className="mt-2 font-['Source_Sans_3'] text-sm leading-relaxed text-[#5C5E62]">
                Thirty minutes with a senior architect — floor plan ideas, budget
                clarity, and next steps.
              </p>

              <div className="mt-7 space-y-5">
                <Field
                  label="Full name"
                  type="text"
                  placeholder="Alexandra Reyes"
                  value={form.name}
                  onChange={handleChange('name')}
                  error={errors.name}
                  autoComplete="name"
                />
                <Field
                  label="Phone"
                  type="tel"
                  placeholder="+1 (555) 000-1234"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  error={errors.phone}
                  autoComplete="tel"
                />
                <Field
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange('email')}
                  error={errors.email}
                  autoComplete="email"
                />
                <Field
                  label="City"
                  type="text"
                  placeholder="Where are you building?"
                  value={form.city}
                  onChange={handleChange('city')}
                  error={errors.city}
                  autoComplete="address-level2"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-3xl bg-[#F5A623] px-8 py-4 font-['Source_Sans_3'] text-base font-semibold text-[#183863] shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:brightness-105 active:scale-95"
              >
                Get a free consultation
                <ArrowRight size={18} strokeWidth={2.4} />
              </motion.button>

              <p className="mt-4 text-center font-['Source_Sans_3'] text-xs leading-relaxed text-[#8E8E8E]">
                Your details stay private — we'll only contact you about your consultation.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
